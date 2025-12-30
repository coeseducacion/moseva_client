import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemGridPeriodoViewModel } from '../viewmodels/item-grid-periodo.viewmodel';
import { ItemSelectAnioViewModel } from '../viewmodels/item-select-anio.viewmodel';
import { ItemTableMFisicaViewModel } from '../viewmodels/item-table-mfisica.viewmodel';
import { DatePipe } from '@angular/common';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { Location } from '@angular/common';
import { HomeViewComponentComponent } from '../../home/home-view-component/home-view-component.component';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ToastrService } from 'ngx-toastr';
import { AppConstants } from 'src/app/shared/app.constants';
import { ConfirmacionComponent } from '../modals/confirmacion/confirmacion.component';
import { MatDialog } from '@angular/material/dialog';
import { ParametroService } from 'src/app/services/parametro/parametro.service';


@Component({
  selector: 'app-metas-fisicas',
  templateUrl: './metas-fisicas.component.html',
  styleUrls: ['./metas-fisicas.component.css']
})
export class MetasFisicasComponent implements OnInit {
  cformulario:number;
  selectedPeriodo:any = new Date().getFullYear();
  selectedRegion:any = 0;
  periodoSelect:boolean;
  tableMetasGen: ItemTableMFisicaViewModel[] = [];
  tableMetas: ItemTableMFisicaViewModel[] = [];
  tableMetasTemp: ItemTableMFisicaViewModel[] = [];
  anios: ItemSelectAnioViewModel[] = [];
  anioCerrado : boolean;
  periodos: ItemGridPeriodoViewModel[] = [];
  loading = true;
  titlePeriodo : string = "";
  selectedActividad: ItemTableMFisicaViewModel[] = [];
  formularioId: Number;
  tablePresupuestalGen: ItemTableMFisicaViewModel[] = [];
  tablePresupuestal: ItemTableMFisicaViewModel[] = [];
  tablePresupuestalTmp: ItemTableMFisicaViewModel[] = [];
  metasFormGroup : FormGroup;
  cperiodo_trimestra : number;
  step : number;
  listTrimestresPreview : any[] = [];
  listTrimFisicPreview : any[] = [];

  constructor(private route: ActivatedRoute,
    private fb: FormBuilder,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private metasFisicasService : MetasFisicasService,
    public datepipe: DatePipe,
    private router: Router,
    public dialog: MatDialog,
    private toastr: ToastrService,
    public modalService : ModalService,
    private parametroService : ParametroService,
    private location: Location) {
    this.cformulario = 0;
    this.periodoSelect = false;
    this.anioCerrado = false;
    this.titlePeriodo = "";
    this.formularioId = 0;
    this.cperiodo_trimestra = 0;
    this.metasFormGroup  = new FormGroup({});
    this.step = 0;
   }

  ngOnInit(): void {
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    this.selectedPeriodo = new Date().getFullYear();
    this.cargarData();
  }
  cargarData() {
    this.metasFisicasService.listPeriodoAnual().subscribe(result => {
      if(result.length > 0) {
        this.anios = result;
        this.cargarPeriodos(this.selectedPeriodo);
      } else {
        this.loading = false;
      }
    });
    this.parametroService.listUgelPorUsuario().subscribe(result => {
      const unique = [...new Set(result.map((item:any) => Number(item.cdre)))];
      this.selectedRegion = unique[0];
    }, error => {
    });
  }
  cargarPeriodos(periodo : number) {
    let anioSelected : ItemSelectAnioViewModel[] = [];
    this.periodos = [];
    anioSelected = this.anios.filter(x=>x.periodo === periodo);
    if(anioSelected.length > 0) {
      this.anioCerrado = anioSelected[0].estado !== 1;
      this.metasFisicasService.listPeriodoTrimestral(periodo).subscribe(result => {
        this.loading = false;
        if(result.length > 0) {
          this.periodos = result;
        }
      });
    } else {
      this.loading = false;
    }
  }
  llenarMeta(cperiodo:number, periodo : string) {
    this.loading = true;
    this.cperiodo_trimestra = cperiodo;
    this.metasFisicasService.listMetaFisicaPorPeriodo(cperiodo).subscribe(result => {
      this.loading = false;
      if(result.length > 0) {
        this.tableMetasGen = result;
        this.tableMetas = result.filter((x:any)=>x.cperiodo_trimestral == this.cperiodo_trimestra);
        this.tableMetasTemp = result.filter((x:any)=>x.cperiodo_trimestral !== this.cperiodo_trimestra);
        const unique = [...new Set(result.filter((x:any)=>x.cperiodo_trimestral !== this.cperiodo_trimestra).map((item : any) => item.dtrimestre))];
        this.listTrimFisicPreview = unique;
      }
    });
    this.metasFisicasService.listMetaPresupPorPeriodo(cperiodo).subscribe(result => {
      this.loading = false;
      if(result.length > 0) {
        this.tablePresupuestalGen = result;
        this.tablePresupuestal = result.filter((x:any)=>x.cperiodo_trimestral == this.cperiodo_trimestra);
        this.tablePresupuestalTmp = result.filter((x:any)=>x.cperiodo_trimestral !== this.cperiodo_trimestra);
        const unique = [...new Set(result.filter((x:any)=>x.cperiodo_trimestral !== this.cperiodo_trimestra).map((item : any) => item.dtrimestre))];
        this.listTrimestresPreview = unique;
        let group : any ={};
        result.filter((x:any)=>x.cperiodo_trimestral == this.cperiodo_trimestra).forEach((item: any) => {
          group[item.metasperiodoid.toString()+'_'+item.metasid.toString()+'_programadro']=new FormControl({value:item.programacion_anual_dre,disabled:false},Validators.required);
          group[item.metasperiodoid.toString()+'_'+item.metasid.toString()+'_ejecutado']=new FormControl({value:item.ejecutado,disabled:false},Validators.required);
        });
        this.metasFormGroup = new FormGroup(group);
      }
    });
    this.periodoSelect = true;
    this.titlePeriodo = periodo;
  }

  validateDispo(codactividad : string) : boolean {
    if(AppConstants.Actividades.Seguridad === codactividad)
      return true
    return false
  }

  syncDispo() {
    let data : any = {};
    data.message = "¿Está seguro de sincronizar la programación de dispositivos con la priorización periodo " + this.selectedPeriodo.toString() +"?";
    data.title = "PROGRAMACIÓN DISPOSITIVO";
    const dialogRef = this.dialog.open(ConfirmacionComponent,{
      data: data
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        this.modalService.showModalLoader(true);
        this.metasFisicasService.syncDispositivoporDre(this.selectedPeriodo,this.selectedRegion).subscribe(result => {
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
  
  backForm() {
    this.location.back();
  }

  backActividad() {
    this.cargarData();
    this.periodoSelect = false;
    this.step = 0;
    this.titlePeriodo = "";
  }
  editarEjecucion(cmap:number, metaavanceid : number, actividadid : number, codactividad : string) {
    let actividad = this.tableMetas.find(x=>x.actividadid == actividadid);
    this.selectedActividad = this.tableMetas.filter(x=>x.actividadid == actividadid);
    if (actividad == undefined ) {
      this.router.navigate(['./detalle-metas-fisicas/',cmap],{relativeTo:this.route});
    } else {
      switch (codactividad){
        case '5005612':
          this.router.navigate(['./ejecucion-emss/',cmap.toString()+"_"+this.titlePeriodo],{relativeTo:this.route});
          break;
        case '5005580':
          this.router.navigate(['./capacitacion-metas-fisicas/',metaavanceid.toString()+"_"+cmap.toString()],{relativeTo:this.route});
          break;
        case '5005581':
          this.router.navigate(['./campania-metas-fisicas/',metaavanceid.toString()+"_"+cmap.toString()],{relativeTo:this.route});
          break;
        case '5005585':
          this.router.navigate(['./ejecutado-seguridad-metas-fisicas/',metaavanceid.toString()+"_"+cmap.toString()],{relativeTo:this.route});
          break;
      }
      
    }
  }

  setTrimestre() : string {
    return this.titlePeriodo
  }

  setStep(index: number) {
    this.step = index;
  }

  saveMetasFisicas() {
    this.modalService.showModalLoader(true);
    let arrayProgramado : any = [];
    let arrayEjectuado : any = [];
    let arrayValor : any = [];
    let flag_error : boolean = false;
    let arrayError : any = [];
    Object.entries(this.metasFormGroup.value).forEach(val=> {
      if(val[1] !== "") {
        if(val[0].indexOf('_programadro') !== -1) {
          let id_split =  val[0].split("_");
          let metasperiodoid = id_split[0];
          let metasavanceid = id_split[1];
          arrayProgramado.push({
            metasperiodoid : metasperiodoid,
            metasavanceid : metasavanceid,
            valor :val[1],
          });
        }
        if(val[0].indexOf('_ejecutado') !== -1) {
          let id_split =  val[0].split("_");
          let metasperiodoid = id_split[0];
          let metasavanceid = id_split[1];
          arrayEjectuado.push({
            metasperiodoid : metasperiodoid,
            metasavanceid : metasavanceid,
            valor :val[1],
          });
        }
      }
    });

    arrayProgramado.forEach((element : any) => {
      let ejecutado =  arrayEjectuado.filter((x:any)=>x.metasperiodoid == element.metasperiodoid);
      if(ejecutado.length === 0) {
        flag_error = true;
        const getIndex = this.tablePresupuestal.findIndex(obj => {
          return obj.metasperiodoid.toString() === element.metasperiodoid;
         });
         arrayError.push({
          mensaje : "Falta agregar el presupuesto en la actividad "+this.tablePresupuestal[getIndex].actividad,
        });
        return;
      }
      arrayValor.push({
        metasperiodoid : element.metasperiodoid,
        metasavanceid : element.metasavanceid,
        programado : element.valor,
        ejecutado : ejecutado[0].valor,
      })
    });

    if(flag_error) {
      if(arrayError.length !== 0) {
        arrayError.forEach((element:any) => {
          this.toastr.info(element.mensaje, 'Info');
        });
      }
      this.modalService.showModalLoader(false);
      return;
    }
    let request = {
      periodotrimestralid : this.cperiodo_trimestra,
      arrayrpta : arrayValor
    };
    this.metasFisicasService.savePresupuestalesTrimestre(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.code === 200) {
        if(result.result != null) {
          if(result.result.codigo === 1) {
            this.toastr.success('Se guardo correctamente!', 'Exitoso');
            this.llenarMeta(this.cperiodo_trimestra,this.titlePeriodo);
            this.step = 2;
          } else {
            this.toastr.info(result.result.mensaje, 'Error');
          }
        }
      }
    });
  }
}