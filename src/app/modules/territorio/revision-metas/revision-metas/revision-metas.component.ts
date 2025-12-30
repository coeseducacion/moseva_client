import { Component, HostListener, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ItemSelectAnioViewModel } from '../../viewmodels/item-select-anio.viewmodel';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { ActivatedRoute, Router } from '@angular/router';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ItemGridPeriodoViewModel } from '../../viewmodels/item-grid-periodo.viewmodel';
import { ToastrService } from 'ngx-toastr';
import { ModalService } from 'src/app/services/modal/modal.service';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { ListParametroResponse } from 'src/app/agents/parametros/response/list-parametro.response';
import { saveAs } from 'file-saver';
import { HttpClientJsonpModule, HttpClientModule } from '@angular/common/http';
import { SincronizarMefComponent } from '../../modals/sincronizar-mef/sincronizar-mef.component';
import { MatDialog } from '@angular/material/dialog';
import { AppConstants } from 'src/app/shared/app.constants';
import { ConfirmacionComponent } from '../../modals/confirmacion/confirmacion.component';

@Component({
  selector: 'app-revision-metas',
  templateUrl: './revision-metas.component.html',
  styleUrls: ['./revision-metas.component.css'],
  providers: [
    HttpClientModule,
    HttpClientJsonpModule,
  ]
})
export class RevisionMetasComponent implements OnInit {
  cformulario:number;
  loading = true;
  periodoSelect:boolean;
  selectedAnio:any = new Date().getFullYear();
  selectedPeriodo : number;
  selectedRegion : number;
  anios: ItemSelectAnioViewModel[] = [];
  formularioId: Number;
  periodos: ItemGridPeriodoViewModel[] = [];
  regiones : ListParametroResponse[] = [];
  listReportes: any = [];
  listReportesTmp : any[] = [];
  listReportesGeneral: any = [];
  listTrimestresPreview : any[] = [];
  step : number;
  stepPlan : number;
  isMobile: boolean = false;

  constructor(private route: ActivatedRoute,
    private location: Location,
    private toastr: ToastrService,
    private router: Router,
    public modalService : ModalService,
    private parametroService : ParametroService,
    private metasFisicasService : MetasFisicasService,
    public dialog: MatDialog,
    private homeViewComponentComponent:HomeViewComponentComponent) {
    this.cformulario = 0;
    this.selectedPeriodo = 0;
    this.selectedRegion = 0;
    this.periodoSelect = false;
    this.formularioId = 0;
    this.step = 0;
    this.stepPlan = 0;
    this.regiones = [];
  }

  ngOnInit(): void {
    this.checkScreenSize();
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    this.selectedAnio = new Date().getFullYear();
    this.cargarData();
  }

  @HostListener('window:resize', ['$event'])
    onResize(event: any) {
      this.checkScreenSize();
    }
  
    checkScreenSize() {
      this.isMobile = window.innerWidth <= 768;
    }
  
    isMobileView(): boolean {
      return this.isMobile;
    }

  cargarData() {
    this.metasFisicasService.listPeriodoAnual().subscribe(result => {
      if(result.length > 0) {
        this.anios = result;
        this.cargarPeriodos(this.selectedAnio);
        this.cargarRegiones();
        this.searchParamUrl();
      } else {
        this.loading = false;
      }
    }, error => {
      this.loading = false
    });
  }
  cargarPeriodos(periodo : number) {
    this.loading = true;
    let anioSelected : ItemSelectAnioViewModel[] = [];
    this.periodos = [];
    this.selectedRegion = 0;
    this.selectedPeriodo = 0;
    anioSelected = this.anios.filter(x=>x.periodo === periodo);
    if(anioSelected.length > 0) {
      this.router.navigate([], {
          relativeTo: this.route,
          queryParams: { anio: periodo },
          queryParamsHandling: 'merge'
      });
      this.metasFisicasService.listPeriodoTrimestral(periodo).subscribe(result => {
        this.loading = false;
        if(result.length > 0) {
          this.periodos = result;
        }
      }, error => {
        this.loading = false
      });
    } else {
      this.loading = false;
    }
  }

  cargarRegiones() {
    this.regiones = [];
    let parametro = new GetParametroRequest();
    parametro.parametros = "DRE";
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.regiones = result.filter(x=>x.dtipo == "DRE");
    }, error => {
    });
  }

  cargarTrimestre(ctrimestre: number) {
    this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { trim: ctrimestre },
        queryParamsHandling: 'merge'
    });
    this.limpiarTable();
  }

  cargarDre(cdre: number) {
    this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { dre: cdre },
        queryParamsHandling: 'merge'
    });
    this.limpiarTable();
  }

  cargarReporteTrimestral() {
    if(this.selectedPeriodo == 0) {
      this.toastr.info('Necesita seleccionar un trimestre', 'Informacion');
      return;
    }
    if(this.selectedRegion == 0) {
      this.toastr.info('Necesita seleccionar una región', 'Informacion');
      return;
    }
    this.modalService.showModalLoader(true);
    let request = {
      periodotrimestreid : this.selectedPeriodo,
      regionid : this.selectedRegion
    }
    this.metasFisicasService.listRevisionPeriodoTrimestral(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      this.loading = false;
      if(result.length > 0) {
        result[0].arrayactividades = result[0].arrayactividades.filter((x:any)=>x.cperiodo_trimestral != this.selectedPeriodo);
        const unique = [...new Set(result[0].arrayactividades.map((item : any) => item.trimestre))];
        this.listReportesTmp = result;
        this.listTrimestresPreview = unique;
        this.cargarActividades();
      }
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }

  cargarActividades() {
    let request = {
      periodotrimestreid : this.selectedPeriodo,
      regionid : this.selectedRegion
    }
    this.modalService.showModalLoader(true);
    this.metasFisicasService.listRevisionPeriodoTrimestral(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      this.loading = false;
      if(result.length > 0) {
        result[0].arrayactividades = result[0].arrayactividades.filter((x:any)=>x.cperiodo_trimestral == this.selectedPeriodo);
        let resultset = [];
        resultset.push({
          arrayactividades : result[0].arrayactividades,
          arrayplanes : result[0].arrayplanes,
          dre : result[0].dre,
          arrayactividadesPreview : this.listReportesTmp[0].arrayactividades
        });
        this.listReportes = resultset;
      }
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }

  editarEjecucionTrimestre(cmap:number, metaavanceid : number, regionid : number, codactividad : string, trimemstre : string) {
    switch (codactividad) {
      case '5005612':
        this.router.navigate(['./ejecucion-emss-view/',cmap.toString()+"_"+trimemstre],{relativeTo:this.route});
        break;
      case '5005580':
        this.router.navigate(['./capacitacion-metas-fisicas/',metaavanceid.toString()+"_"+cmap.toString()+"_"+regionid.toString()],{relativeTo:this.route});
        break;
      case '5005581':
        this.router.navigate(['./campania-metas-fisicas/',metaavanceid.toString()+"_"+cmap.toString()],{relativeTo:this.route});
        break;
      case '5005585':
        this.router.navigate(['./ejecutado-seguridad-metas-fisicas/',metaavanceid.toString()+"_"+cmap.toString()+"_"+regionid.toString()],{relativeTo:this.route});
        break;
    }
  }

  editaProgramacion(cmap:number, metaavanceid : number, codactividad : string, regionid : number) {
    switch (codactividad) {
      case '0':
        this.router.navigate(['./detalle-metas-fisicas/',metaavanceid],{relativeTo:this.route});
        break;
      case '5005580':
        this.router.navigate(['./programacion-metas-fisicas/',metaavanceid+"_"+regionid.toString()],{relativeTo:this.route});
        break;
      case '5005581':
        this.router.navigate(['./programado-campania-metas-fisicas/',metaavanceid],{relativeTo:this.route});
        break;
      case '5005585':
        this.router.navigate(['./seguridad-metas-fisicas/',metaavanceid.toString()+"_"+cmap.toString()+"_"+regionid.toString()],{relativeTo:this.route});
        break;
    }
  }

  UpdateMEF(){
    let data = this.anios.filter(x=>x.estado === 1);
    const dialogRef = this.dialog.open(SincronizarMefComponent,{
      data: data
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result != undefined) {
        if(result.length > 0){
        }
      }
    });
  }

  syncDispo() {
    let data : any = {};
    data.message = "¿Está seguro de sincronizar la programación de dispositivos con la priorización periodo " + this.selectedAnio.toString() +"?";
    data.title = "PROGRAMACIÓN DISPOSITIVO";
    const dialogRef = this.dialog.open(ConfirmacionComponent,{
      data: data
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        this.modalService.showModalLoader(true);
        this.metasFisicasService.syncDispositivoporDre(this.selectedAnio,this.selectedRegion).subscribe(result => {
          this.modalService.showModalLoader(false);
          if(result.codigo === 200) {
            this.toastr.success('Sincronizado correctamente', 'Exitoso');
          } else {
            this.toastr.info(result.mensaje, 'Información');
          }
        }, error => {
          this.modalService.showModalLoader(false);
          this.toastr.error('Error al sincronizar', 'Error');
        });
      }
    });
  }

  validatesync(actividad : any) : boolean {
    return actividad.codigo	 === AppConstants.Actividades.Seguridad && actividad.meta === AppConstants.Metas.Fisicas; 
  } 

  ExportFormacion() {
    this.modalService.showModalLoader(true);
    this.metasFisicasService.exportFormacion(this.selectedAnio).subscribe((blob:Blob) => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"Formacion");
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }

  ExportDispositivo() {
    this.modalService.showModalLoader(true);
    this.metasFisicasService.exportDispositivo(this.selectedAnio).subscribe((blob:Blob) => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"Dispositivos");
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }

  SyncDispositivoAll() {
    let data : any = {};
    data.message = "¿Está seguro de sincronizar la programación de dispositivos con la priorización periodo " + this.selectedAnio.toString() +"?";
    data.title = "PROGRAMACIÓN DISPOSITIVO";
    const dialogRef = this.dialog.open(ConfirmacionComponent,{
      data: data
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        this.modalService.showModalLoader(true);
        this.metasFisicasService.syncDispositivo(this.selectedAnio).subscribe(result => {
          this.modalService.showModalLoader(false);
          if(result.codigo === 200) {
            this.toastr.success('Sincronizado correctamente', 'Exitoso');
          } else {
            this.toastr.info(result.mensaje, 'Información');
          }
        }, error => {
          this.modalService.showModalLoader(false);
          this.toastr.error('Error al sincronizar', 'Error');
        });
      }
    });
  }

  setStep(index: number) {
    this.step = index;
  }

  setStepPlan(index: number) {
    this.stepPlan = index;
  }
  getPercentageClass(actividad: any): string {
    if (actividad.programado_anual === 0) {
      return 'percentage-low';
    }
    
    const percentage = (actividad.ejecutado_anual * 100) / actividad.programado_anual;
    
    if (percentage >= 70) {
      return 'percentage-high';
    } else if (percentage >= 30) {
      return 'percentage-medium';
    } else {
      return 'percentage-low';
    }
  }

  backForm() {
    this.location.back();
  }
  limpiarTable() {
    this.listReportes = [];
  }
  searchParamUrl() {
    this.route.queryParamMap.subscribe(params => {
        const id = params.get('anio');
        const ctrim = params.get('trim');
        const cdre = params.get('dre');
        if(id !== null) {
            this.selectedAnio = Number(id)
        }
        else {
          this.selectedAnio = new Date().getFullYear();
        }
        if(ctrim !== null) {
            this.selectedPeriodo = Number(ctrim)
        }
        if(cdre !== null) {
            this.selectedRegion = Number(cdre)
        }
        if(id !== null && ctrim !== null && cdre !== null) {
          this.cargarReporteTrimestral();
        }
    });
  }
}
