import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { DateAdapter, MAT_DATE_FORMATS, NativeDateAdapter } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { SeguridadAdapter } from 'src/app/adapters/seguridad/seguridad.adapter';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { SeguridadService } from 'src/app/services/seguridad/seguridad.service';
import { AprobacionActaModalComponent } from '../modals/aprobacion-acta-modal/aprobacion-acta-modal.component';
import { DispositivoCommentModalComponent } from '../dispositivo/modals/dispositivo-comment-modal/dispositivo-comment-modal.component';
import { DetailActaDispositivoComponent } from '../dispositivo/modals/detail-acta-dispositivo/detail-acta-dispositivo.component';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { ListParametroResponse } from 'src/app/agents/parametros/response/list-parametro.response';
import { animate, style, transition, trigger } from '@angular/animations';
class CustomDateAdapter extends NativeDateAdapter {
  format(date: Date): string {
    return `${date.getFullYear()}`;
  }
}

@Component({
  selector: 'app-aprobacion-dispositivo',
  templateUrl: './aprobacion-dispositivo.component.html',
  styleUrls: ['./aprobacion-dispositivo.component.css'],
  providers: [
    { provide: DateAdapter, useClass: CustomDateAdapter },
    {
      provide: MAT_DATE_FORMATS,
      useValue: {
        parse: { dateInput: 'YYYY' },
        display: { dateInput: 'YYYY', monthYearLabel: 'YYYY', dateA11yLabel: 'LL', monthYearA11yLabel: 'YYYY' },
      },
    },
  ],
  animations: [
    // Definición de la animación de aparición/desaparición
    trigger('fadeInOut', [
      transition(':enter', [ // -> void => *
        style({ opacity: 0, transform: 'translateY(-10px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [ // -> * => void
        animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' }))
      ])
    ])
  ]
})
export class AprobacionDispositivoComponent implements OnInit {
  cformulario:number;
  loading : boolean = true;
  date = new FormControl(new Date());
  dreList: ListParametroResponse[];
  selectDre : string = "0";
  displayedColumns: string[] = [
    'opcionedit',
    'estado', 
    'nro',
    'institucion',
    'dre',
    'ugel',
    'codlocal',
    'codmodular',
    'archivo'];
    dataSource: MatTableDataSource<any>;

  constructor(private route: ActivatedRoute,
    private dispositivosService: SeguridadService,
    public modalService : ModalService,
    private monitoreoService : MonitoreoService,
    private seguridadAdapter : SeguridadAdapter,
    private parametroService : ParametroService,
    public dialog: MatDialog,
    private toastr: ToastrService,
    private sanitizer:DomSanitizer
  )
  {
    this.cformulario = 0;
    this.dataSource = new MatTableDataSource<any>();
    this.dreList = [];
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    this.cargarData(this.date.value.getFullYear(),this.selectDre);
    let parametro = new GetParametroRequest();
    parametro.parametros = "DRE";
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.dreList = result.filter(x=>x.dtipo == "DRE");
    });
  }

  cargarData(anio : number, cdre : string) {
    this.loading = false;
    this.modalService.showModalLoader(true);
    const authuser = this.monitoreoService.getSession();
    let cperfil = 0;
    if(authuser != null) {
      cperfil = authuser.cperfil;
    }
    this.dispositivosService.listIeAprobacionActa(anio, cperfil,Number(cdre)).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.codigo === 200) {
        let filterResult = result.result.filter((x:any)=>x.cambio_estado === 0 && x.estado != 2);
        this.dataSource = this.seguridadAdapter.GetInstitucionesAprobados(filterResult);
      } else {
        this.toastr.error(result.mensaje, 'Error');
      }
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }

  viewComment(row : any) {
    this.dispositivosService.listObservacionesActa(row.cacta_dispositivo).subscribe(result => {
      this.viewModalComment(result);
    }, error => {
      this.loading = false;
    });
  }

  viewModalComment(resultData : any) {
    const dialogRef = this.dialog.open(DispositivoCommentModalComponent,{
      data: resultData
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result)
        this.cargarData(this.date.value.getFullYear(),this.selectDre);
    });
  }

  viewDetailActa(row : any) {
    const dialogRef = this.dialog.open(DetailActaDispositivoComponent,{
      data: row
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result)
        this.cargarData(this.date.value.getFullYear(),this.selectDre);
    });
  }

  aprobacionActa(row : any) {
    row.anio = this.date.value.getFullYear();
    const dialogRef = this.dialog.open(AprobacionActaModalComponent,{
      data: row,
      width: 'clamp(450px, 50vw, 600px)',
      autoFocus: false,
      panelClass: 'aprobacion-acta-dialog-container'
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result)
        this.cargarData(this.date.value.getFullYear(),this.selectDre);
    });
  }

  verUrl(url: string) {
    if (url && url.trim() !== '') {
      window.open(url, '_blank');
    }
  }

  sanitize(url:string) {
    if(url != "") {
      return this.sanitizer.bypassSecurityTrustResourceUrl(url);
    }else {
      return url;
    }
  }

  onYearSelected(date: Date, datepicker: any) {
    const normalizedYear = date.getFullYear();
    this.date.setValue(new Date(normalizedYear, 12, 0));
    datepicker.close();
  }
}