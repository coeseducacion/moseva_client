import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { DateAdapter, MAT_DATE_FORMATS, NativeDateAdapter } from '@angular/material/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DispositivoActaModalComponent } from './modals/dispositivo-acta-modal/dispositivo-acta-modal.component';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';

import { ModalService } from 'src/app/services/modal/modal.service';
import { SeguridadService } from 'src/app/services/seguridad/seguridad.service';
import { ToastrService } from 'ngx-toastr';
import { DomSanitizer } from '@angular/platform-browser';
import { SeguridadAdapter } from 'src/app/adapters/seguridad/seguridad.adapter';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { saveAs } from 'file-saver';
import { DispositivoCommentModalComponent } from './modals/dispositivo-comment-modal/dispositivo-comment-modal.component';
import { GenerateActaDispositivoComponent } from './modals/generate-acta-dispositivo/generate-acta-dispositivo.component';
import { DispositivoPlanoModalComponent } from './modals/dispositivo-plano-modal/dispositivo-plano-modal.component';


class CustomDateAdapter extends NativeDateAdapter {
  format(date: Date): string {
    return `${date.getFullYear()}`;
  }
}

@Component({
  selector: 'app-dispositivo',
  templateUrl: './dispositivo.component.html',
  styleUrls: ['./dispositivo.component.css'],
  providers: [
    { provide: DateAdapter, useClass: CustomDateAdapter },
    {
      provide: MAT_DATE_FORMATS,
      useValue: {
        parse: { dateInput: 'YYYY' },
        display: { dateInput: 'YYYY', monthYearLabel: 'YYYY', dateA11yLabel: 'LL', monthYearA11yLabel: 'YYYY' },
      },
    },
  ]
})
export class DispositivoComponent implements OnInit {
  cformulario:number;
  loading : boolean = true;
  date = new FormControl(new Date());
  selected = new FormControl("0");
  displayedColumns: string[] = [
    'opciondonwload',
    'opcionedit',
    'opcionplano',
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
    private toastr: ToastrService,
    public dialog: MatDialog,
    private sanitizer:DomSanitizer,
    private router: Router) {
      this.cformulario = 0;
      this.dataSource = new MatTableDataSource<any>();
    }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    this.loading = false;
    this.cargarData(this.date.value.getFullYear());
  }

  cargarData(anio : number) {
    this.modalService.showModalLoader(true);
    const authuser = this.monitoreoService.getSession();
    let cperfil = 0;
    if(authuser != null){
      cperfil = authuser.cperfil;
    }
    this.dispositivosService.listIeDispositivos(anio, cperfil).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.codigo === 200) {
        this.dataSource = this.seguridadAdapter.GetInstituciones(result.result);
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

  viewCommentPlano(row : any) {
    this.dispositivosService.listObservacionesPlano(row.cplano).subscribe(result => {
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
        this.cargarData(this.date.value.getFullYear());
    });
  }

  createActaPdf(row : any) {
    this.modalService.showModalLoader(true);
    let request = {
      "cpriorizacion" : 2,
      "codigo_local" : row.codlocal,
      "dni_director" : row.dni_director,
      "nombre_ie" : row.nombreie,
      "director" : row.director,
      "codigo_acta" : row.codigo_acta,
      "nombre_archivo" : "ActaDispositivo",
      "departamento" : row.departamento,
      "provincia" : row.provincia,
      "distrito" : row.distrito
    }
    this.dispositivosService.exportActaDispositivo(request).subscribe((blob:Blob) => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"ActaDispositivo.pdf");
    }, error => {
      this.modalService.showModalLoader(false);
    });
    // const dialogRef = this.dialog.open(GenerateActaDispositivoComponent,{
    //   data: row
    // });
    // dialogRef.afterClosed().subscribe(result => {
    //   if(result)
    //     this.cargarData(this.date.value.getFullYear());
    // });
  }

  editarActa(row : any, mantenimiento : string){
    row.mantenimiento = mantenimiento;
    row.anio = this.date.value.getFullYear();
    const dialogRef = this.dialog.open(DispositivoActaModalComponent,{
      data: row
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result)
        this.cargarData(this.date.value.getFullYear());
    });
  }

  editarPlano(row : any, mantenimiento : string) {
    row.mantenimiento = mantenimiento;
    row.anio = this.date.value.getFullYear();
    const dialogRef = this.dialog.open(DispositivoPlanoModalComponent,{
      data: row
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result)
        this.cargarData(this.date.value.getFullYear());
    });
  }

  verArchivo(ruta: any){
    if (ruta == "") {
      return;
    }
  }

  sanitize(url:string){
    if(url != ""){
      return this.sanitizer.bypassSecurityTrustResourceUrl(url);
    }else {
      return url;
    }
  }

  onYearSelected(date: Date, datepicker: any){
    const normalizedYear = date.getFullYear();
    this.date.setValue(new Date(normalizedYear, 12, 0));
    datepicker.close();
  }

}
