import { AfterViewInit, Component, Input, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { DateAdapter, MAT_DATE_FORMATS, NativeDateAdapter } from '@angular/material/core';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { FormControl } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ListParametroResponse } from 'src/app/agents/parametros/response/list-parametro.response';
import { ListInstitucionAsigPlanMultRequest } from 'src/app/agents/monitoreo/plan_multisectorial/mantenimiento/request/get_institucion_asign_plan_mult.request';
import { MatTableDataSource } from '@angular/material/table';
import { ItemTableDistribucionViewModel } from '../viewmodels/item-table-distribucion.viewmodel';
import { MonitoreoAdapter } from 'src/app/adapters/monitoreo/monitoreo.adapter';
import { ModalService } from 'src/app/services/modal/modal.service';
import { SelectionModel } from '@angular/cdk/collections';
import { ItemCheckDistribucionViewModel } from '../viewmodels/item-check-distribucion.viewmodel';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DistribucionKitsModalComponent } from '../../modals/distribucion-kits-modal/distribucion-kits-modal.component';
import { debounce, debounceTime, startWith } from 'rxjs/operators';
import { DistribucionKitsUgelModalComponent } from '../../modals/distribucion-kits-ugel-modal/distribucion-kits-ugel-modal.component';
import { DomSanitizer } from '@angular/platform-browser';
import { ObservacionKitsModalComponent } from '../../modals/observacion-kits-modal/observacion-kits-modal.component';
class CustomDateAdapter extends NativeDateAdapter {
  format(date: Date): string {
    return `${date.getFullYear()}`;
  }
}

@Component({
  selector: 'app-distribucion-kits',
  templateUrl: './distribucion-kits.component.html',
  styleUrls: ['./distribucion-kits.component.css'],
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
export class DistribucionKitsComponent implements OnInit {
  cformulario:number;
  estadokits = new FormControl("1");
  tipokits = new FormControl("1");
  regionform = new FormControl("0");
  dreform = new FormControl("0");
  ugelform = new FormControl("0");
  estadoform = new FormControl("0");
  date = new FormControl(new Date());
  region: ListParametroResponse[];
  dre: ListParametroResponse[];
  ugel: ListParametroResponse[];
  pageSize = 50;
  currentPage = 0;
  totalSize = 0;
  array: any;
  loading : boolean;
  selection = new SelectionModel<ItemCheckDistribucionViewModel>(true, []);
  displayedColumns: string[] = [
    'opcionedit',
    'numero', 
    'dre', 
    'ugel',
    'codmodular',
    'institucion'];
    displayedRevisionColumns: string[] = [
      'opcionedit',
      'cambios', 
      // 'nro', 
      'cantidadkits',
      'fecharecepcion',
      'dre',
      'ugel',
      'codlocal',
      'codmodular',
      'institucion',
      'provincia',
      'distrito',
      'centrop',
      'nivel',
      'archivo'];

    dataSource: MatTableDataSource<ItemTableDistribucionViewModel>;
    dataRevisionActas: MatTableDataSource<ItemTableDistribucionViewModel>;
    @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;

  constructor(paginator: MatPaginator, sort: MatSort,
    private monitoreoService : MonitoreoService,
    private parametroService : ParametroService,
    public modalService : ModalService,
    private route: ActivatedRoute,
    public dialog: MatDialog,
    private sanitizer:DomSanitizer,
    private monitorAdapter: MonitoreoAdapter,
    private router: Router) {
      this.cformulario = 0;
      this.region = [];
      this.dre = [];
      this.ugel = [];
      this.dataSource = new MatTableDataSource<ItemTableDistribucionViewModel>();
      this.dataSource.paginator = paginator;
      this.dataRevisionActas = new MatTableDataSource<ItemTableDistribucionViewModel>();
      this.dataRevisionActas.paginator = paginator;
      this.paginator = paginator;
      this.loading = false;
    }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    let parametro = new GetParametroRequest();
    parametro.parametros = "REGION,DRE,UGEL";
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.region = result.filter(x=>x.dtipo == "REGION" && x.estado == 1);
      this.dre = result.filter(x=>x.dtipo == "DRE" && x.estado == 1);
      this.ugel = result.filter(x=>x.dtipo == "UGEL" && x.estado == 1);
    });
    this.cargarData(false);
  }
  cleantable(){
    this.cargarData(true)
  }

  cargarData(carga : boolean){
    this.selection = new SelectionModel<ItemCheckDistribucionViewModel>(true, []);
    this.dataSource = new MatTableDataSource<ItemTableDistribucionViewModel>();
    this.dataRevisionActas = new MatTableDataSource<ItemTableDistribucionViewModel>();
    if(carga){
      this.modalService.showModalLoader(true);
    }
    let request = new ListInstitucionAsigPlanMultRequest();
    request.anio = this.date.value.getFullYear();
    request.estadokit = this.estadokits.value;
    request.cregion = this.regionform.value;
    request.cdre = this.dreform.value;
    request.cugel = this.ugelform.value;
    request.estado = this.estadoform.value;
    request.tipo = 1;
    request.tipokit = this.tipokits.value;
    this.monitoreoService.asignacionKits(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(this.estadokits.value === 3){
        this.dataRevisionActas = this.monitorAdapter.GetAsignacionKits(result);
        this.dataRevisionActas.paginator = this.paginator;
      } else {
        this.dataSource = this.monitorAdapter.GetAsignacionKits(result);
        this.dataSource.paginator = this.paginator;
      }
      this.array = result.result;
      this.totalSize = this.array.length;
      this.iterator();
      this.loading = true;
    });
  }
  salidaKits(){
    let row : any = this.selection.selected;
    if(this.estadokits.value === "1") {
      const dialogRef = this.dialog.open(DistribucionKitsModalComponent,{
        data: row
      });
      dialogRef.afterClosed().subscribe(result => {
        if(result){
          this.cargarData(true);
        }
      });
    } else if(this.estadokits.value === "2"){
      const dialogRefRec = this.dialog.open(DistribucionKitsUgelModalComponent,{
        data: row
      });
      dialogRefRec.afterClosed().subscribe(result => {
        if(result){
          this.cargarData(true);
        }
      });
    }
  }

  editarObservacion(row : any) {
    row.mantenimiento = "C";
    row.estado_cambio = this.tipokits.value;
    const dialogRef = this.dialog.open(ObservacionKitsModalComponent,{
      data: row
    });
    dialogRef.afterClosed().subscribe(result => {
      this.cargarData(true);
    });
  }

  sanitize(url:string){
    if(url!=""){
      return this.sanitizer.bypassSecurityTrustResourceUrl(url);
    }else {
      return url;
    }
  }

  handlePage(e: any) {
    this.currentPage = e.pageIndex;
    this.pageSize = e.pageSize;
    this.iterator();
  }
  private iterator() {
    const end = (this.currentPage + 1) * this.pageSize;
    const start = this.currentPage * this.pageSize;
    const part = this.array.slice(start, end);
    this.dataSource = new MatTableDataSource<ItemTableDistribucionViewModel>(part);
    this.dataRevisionActas = new MatTableDataSource<ItemTableDistribucionViewModel>(part);
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }

    this.selection.select(...this.dataSource.data);
  }

  onYearSelected(date: Date, datepicker: any){
    const normalizedYear = date.getFullYear();
    this.date.setValue(new Date(normalizedYear, 12, 0));
    datepicker.close();
  }

}
