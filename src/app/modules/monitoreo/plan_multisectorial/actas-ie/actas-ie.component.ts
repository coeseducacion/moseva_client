import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { ItemTableActasViewModel } from '../../ficha_monitoreo/encuesta_ficha/ejecucion_ficha/viewmodels/item-table-actas.viewmodel';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { ListInstitucionPlanMultRequest } from 'src/app/agents/monitoreo/plan_multisectorial/actas/request/get_institucion_plan_mult.request';
import { MonitoreoAdapter } from 'src/app/adapters/monitoreo/monitoreo.adapter';
import { RegistroActaComponent } from '../modals/registro-acta/registro-acta.component';
import { DateAdapter, MAT_DATE_FORMATS, NativeDateAdapter } from '@angular/material/core';
import { GetPermisoRequest } from 'src/app/agents/parametros/request/get-permiso.request';
import { forkJoin } from 'rxjs';
import { ModalService } from 'src/app/services/modal/modal.service';
import { DomSanitizer } from '@angular/platform-browser';
import { ObservacionKitsModalComponent } from '../modals/observacion-kits-modal/observacion-kits-modal.component';
class CustomDateAdapter extends NativeDateAdapter {
  format(date: Date): string {
    return `${date.getFullYear()}`;
  }
}


@Component({
  selector: 'app-actas-ie',
  templateUrl: './actas-ie.component.html',
  styleUrls: ['./actas-ie.component.css'],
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
export class ActasIeComponent implements OnInit {
  cformulario:number;
  selected = new FormControl("0");
  date = new FormControl(new Date());
  authuser : any;
  cperfil: number;
  cusuario: number;
  agregar: number;
  consultar: number;
  eliminar: number;
  modificar: number;
  exportar: number;
  listNivel: string[] = []
  displayedColumns: string[] = [
    'opcionedit',
    'estado', 
    'nro', 
    'dre',
    'ugel',
    'codmodular',
    'institucion',
    'archivo'];
  dataSource: MatTableDataSource<ItemTableActasViewModel>;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  

  constructor(paginator: MatPaginator, private monitoreoService : MonitoreoService,
    private parametroService: ParametroService,
    private monitorAdapter: MonitoreoAdapter,
    private route: ActivatedRoute,
    private router: Router,
    public dialog: MatDialog,
    public modalService : ModalService,
    private sanitizer:DomSanitizer) {
    this.dataSource = new MatTableDataSource<ItemTableActasViewModel>();
    this.dataSource.paginator = paginator;
    this.paginator = paginator;
    this.cformulario = 0;
    this.cperfil = 0;
    this.cusuario = 0;
    this.agregar = 0;
    this.consultar = 0;
    this.eliminar = 0;
    this.modificar = 0;
    this.exportar = 0;
  }

  ngOnInit(): void {
    this.authuser = this.monitoreoService.getSession();
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    if(this.authuser != null){
      this.cperfil = this.authuser.cperfil;
      this.cusuario = this.authuser.cusuario;
    }
    /**/
    let requestPermiso = new GetPermisoRequest;
    requestPermiso.caplicativo = 1;
    requestPermiso.cperfil = this.cperfil;
    requestPermiso.formulario = "EntregaKit";

    let requestInstitucion = new ListInstitucionPlanMultRequest();
    requestInstitucion.anio = this.date.value.getFullYear();
    requestInstitucion.estadokit = 3;
    requestInstitucion.cregion = 0;
    requestInstitucion.cdre = 0;
    requestInstitucion.cugel = 0;
    requestInstitucion.estado = this.selected.value;
    requestInstitucion.tipo = 0;
    requestInstitucion.tipokit = "1";
    requestInstitucion.cusuario = this.cusuario;
    requestInstitucion.cperfil = this.cperfil;
    /**/
    this.modalService.showModalLoader(true);
    let source = [this.parametroService.listPermisos(requestPermiso),
      this.monitoreoService.listInstitucionPlanMult(requestInstitucion)
    ];
    forkJoin(source).subscribe(result => {
      this.modalService.showModalLoader(false);
      var permisos = result[0];
      let institutos : any = result[1];
      Array.prototype.forEach.call(permisos,element => {
        this.agregar = element.iagregar;
        this.consultar = element.iconsultar;
        this.eliminar = element.ieliminar;
        this.modificar = element.imodificar;
        this.exportar = element.iexportar;
      });
      this.dataSource = this.monitorAdapter.GetInstitucionesPM(institutos, this.date.value.getFullYear());
      const unique = Array.from(new Set(this.dataSource.data.map((item : any) => item.nivel)));
      this.listNivel = unique;
      this.dataSource.paginator = this.paginator;
    });
  }

  cargarData() {
    this.modalService.showModalLoader(true);
    let request = new ListInstitucionPlanMultRequest();
    request.anio = this.date.value.getFullYear();
    request.estadokit = 3;
    request.cregion = 0;
    request.cdre = 0;
    request.cugel = 0;
    request.estado = this.selected.value;
    request.tipo = 0;
    request.tipokit = "1";
    request.cusuario = this.cusuario;
    request.cperfil = this.cperfil;
    this.monitoreoService.listInstitucionPlanMult(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      this.dataSource = this.monitorAdapter.GetInstitucionesPM(result, this.date.value.getFullYear());
      this.dataSource.paginator = this.paginator;
    });
  }

  editarActa(row : any, mantenimiento : string){
    row.mantenimiento = mantenimiento;
    row.estado_cambio = 1;
    const dialogRef = this.dialog.open(RegistroActaComponent,{
      data: row
    });
    dialogRef.afterClosed().subscribe(result => {
      this.cargarData();
    });
  }
  semaforo(estado:number,estado_cambio:number){
    return estado == 2 ? '#1ABB9C': estado_cambio == 1 ? '#E74C3C':'#1ABB9C';
  }
  editarObservacion(row: any){
    row.mantenimiento = "O";
    row.estado_cambio = 1;
    const dialogRef = this.dialog.open(ObservacionKitsModalComponent,{
      data: row
    });
    dialogRef.afterClosed().subscribe(result => {
      this.cargarData();
    });
  }
  onYearSelected(date: Date, datepicker: any) {
    const normalizedYear = date.getFullYear();
    this.date.setValue(new Date(normalizedYear, 12, 0));
    datepicker.close();
  }
  verArchivo(ruta: any){
    if (ruta == "") {
      return;
    }
  }
  sanitize(url:string){
    if(url!=""){
      return this.sanitizer.bypassSecurityTrustResourceUrl(url);
    }else {
      return url;
    }
  }

}
