import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { FormBuilder, Validators, FormGroup, FormControl } from '@angular/forms';
import { Location } from '@angular/common';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { SaveMetasCampaniaDetalleRequest } from 'src/app/agents/territorio/request/save-metas-campania-detalle.request';
import { ModalService } from 'src/app/services/modal/modal.service';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ParametroService } from 'src/app/services/parametro/parametro.service';

@Component({
  selector: 'app-campania-metas-fisicas-view',
  templateUrl: './campania-metas-fisicas-view.component.html',
  styleUrls: ['./campania-metas-fisicas-view.component.css']
})
export class CampaniaMetasFisicasViewComponent implements OnInit {
  cmap : number;
  metaavanceid : number;
  formularioId: Number;
  loading : boolean;
  cantCampanias : number;
  arrayCampania : any[] = [];
  firstFormGroup : FormGroup;
  listDifus : any;
  listMedios : any;
  listMediosFilter : any;
  listDifusDescripcion : any;
  displayedColumns: string[] = ['number', 'denomination', 'period', 'diffusion', 'media', 'comments'];
  mediosPorFila: Map<number, any[]> = new Map();
  

  constructor(private fb: FormBuilder,
    private route: ActivatedRoute,
    private metasFisicasService : MetasFisicasService,
    public modalService : ModalService,
    private parametroService : ParametroService,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private toastr: ToastrService,
    private router: Router,
    private location: Location) {
    this.metaavanceid = 0;
    this.cmap = 0;
    this.formularioId = 0;
    this.loading = true;
    this.cantCampanias = 0;
    this.firstFormGroup = new FormGroup({});
    this.listMediosFilter = [];
    this.listDifusDescripcion = [];
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['cmap']);
      if(formularioParms.split("_").length>1){
        this.metaavanceid = Number(formularioParms.split("_")[0]);
        this.cmap = Number(formularioParms.split("_")[1]);
      }
    });
    this.formularioId = this.homeViewComponentComponent.formulario();
    let parametro = new GetParametroRequest();
    parametro.parametros = "DIFUS,MEDIOS,";
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.listDifus = result.filter(x=>x.dtipo == "DIFUS" && x.estado == 1);
      this.listMedios = result.filter(x=>x.dtipo == "MEDIOS" && x.estado == 1);
      this.cargarData();
    });
  }
  cargarData() {
    let request = {
      metaavanceid : this.metaavanceid,
      metaperiodoid : this.cmap
    }
    this.metasFisicasService.listCampaniaDetalle(request).subscribe(result => {
      this.arrayCampania = result;
      this.cantCampanias = result.length;
      this.loading = false;
      let group : any ={};
      let count : number = 1;
      result.forEach(x => {
        this.changeDifusion(x.difusion.split(",").map(Number));
        group[x.metaavancecampaniaid.toString()+"_"+count.toString()+"_denomin"] = new FormControl({value:x.denominacion,disabled:false});
        group[x.metaavancecampaniaid.toString()+"_"+count.toString()+"_periodoi"] = new FormControl({value:x.periodo,disabled:false});
        group[x.metaavancecampaniaid.toString()+"_"+count.toString()+"_fin"] = new FormControl({value:x.periodo_fin,disabled:false});
        group[x.metaavancecampaniaid.toString()+"_"+count.toString()+"_difu"] = new FormControl({value:x.difusion.split(",").map(Number),disabled:false});
        group[x.metaavancecampaniaid.toString()+"_"+count.toString()+"_medio"] = new FormControl({value:x.medios.split(",").map(Number),disabled:false});
        group[x.metaavancecampaniaid.toString()+"_"+count.toString()+"_comentario"] = new FormControl({value:x.comentario,disabled:false});
        count++;
      });
      this.firstFormGroup = new FormGroup(group);
      });
  }

  addfiles() {
    for (let i = 0;i<this.cantCampanias;i++) {
      if(this.arrayCampania.length < i+1) {
        this.arrayCampania.push({
          metaavancecampaniaid : 0,
          metaavanceid : this.metaavanceid,
          periodotrimestralid : this.cmap,
          denominacion : "",
          periodo : "",
          periodo_fin : "",
          difusion : "",
          medios : "",
          comentario : ""
        });
      } else {
        if(this.cantCampanias == (i + 1) && this.arrayCampania.length > this.cantCampanias) {
          this.arrayCampania.splice(i+1,this.arrayCampania.length);
        }
      }
    }
    let group : any ={};
    let count : number = 1;
    this.arrayCampania.forEach(x => {
      group[x.metaavancecampaniaid.toString()+"_"+count.toString()+"_denomin"] = new FormControl({value:x.denominacion,disabled:false});
      group[x.metaavancecampaniaid.toString()+"_"+count.toString()+"_periodoi"] = new FormControl({value:x.periodo,disabled:false});
      group[x.metaavancecampaniaid.toString()+"_"+count.toString()+"_fin"] = new FormControl({value:x.periodo_fin,disabled:false});
      group[x.metaavancecampaniaid.toString()+"_"+count.toString()+"_difu"] = new FormControl({value:x.difusion === "" ? [] : x.difusion.split(",").map(Number),disabled:false});
      group[x.metaavancecampaniaid.toString()+"_"+count.toString()+"_medio"] = new FormControl({value:x.medios === "" ? [] : x.medios.split(",").map(Number),disabled:false});
      group[x.metaavancecampaniaid.toString()+"_"+count.toString()+"_comentario"] = new FormControl({value:x.comentario,disabled:false});
      count++;
    });
    this.firstFormGroup = new FormGroup(group);
  }

  SaveRespuestas() {
    this.modalService.showModalLoader(true);
    let arrayValor : any = [];
    let denom_array : any = [];
    let periodo_array : any = [];
    let periodofin_array : any = [];
    let difusion_array : any = [];
    let medio_array : any = [];
    let comentario_array : any = [];
    let flag_error : boolean = false;
    Object.entries(this.firstFormGroup.value).forEach(val=> {
      if(val[1] !== "" && val[1] !== null && val[1] !== "null") {
        if(val[0].indexOf('_denomin') !== -1) {
          let id_split =  val[0].split("_");
          let metaavancecampaniaid = id_split[0];
          let id = id_split[1];
          denom_array.push({
            metaavancecampaniaid: metaavancecampaniaid.toString(),
            id: id.toString(),
            valor : val[1]
          });
        }
        if(val[0].indexOf('_periodo') !== -1) {
          let id_split =  val[0].split("_");
          let metaavancecampaniaid = id_split[0];
          let id = id_split[1];
          periodo_array.push({
            metaavancecampaniaid: metaavancecampaniaid.toString(),
            id: id.toString(),
            valor : val[1]
          });
        }
        if(val[0].indexOf('_fin') !== -1) {
          let id_split =  val[0].split("_");
          let metaavancecampaniaid = id_split[0];
          let id = id_split[1];
          periodofin_array.push({
            metaavancecampaniaid: metaavancecampaniaid.toString(),
            id: id.toString(),
            valor : val[1]
          });
        }
        if(val[0].indexOf('_difu') !== -1) {
          let id_split =  val[0].split("_");
          let metaavancecampaniaid = id_split[0];
          let id = id_split[1];
          let valor : any = [];
          valor = val[1];
          difusion_array.push({
            metaavancecampaniaid: metaavancecampaniaid.toString(),
            id: id.toString(),
            valor : valor.join(",")
          });
        }
        if(val[0].indexOf('_medio') !== -1) {
          let id_split =  val[0].split("_");
          let metaavancecampaniaid = id_split[0];
          let id = id_split[1];
          let valor : any = [];
          valor = val[1];
          medio_array.push({
            metaavancecampaniaid: metaavancecampaniaid.toString(),
            id: id.toString(),
            valor : valor.join(",")
          });
        }
        if(val[0].indexOf('_comentario') !== -1) {
          let id_split =  val[0].split("_");
          let metaavancecampaniaid = id_split[0];
          let id = id_split[1];
          comentario_array.push({
            metaavancecampaniaid: metaavancecampaniaid.toString(),
            id: id.toString(),
            valor : val[1]
          });
        }
      }
    });
    denom_array.forEach((element : any) => {
      let periodo =  periodo_array.filter((x:any)=>x.id == element.id);
      let periodo_fin =  periodofin_array.filter((x:any)=>x.id == element.id);
      let difusion =  difusion_array.filter((x:any)=>x.id == element.id);
      let medio =  medio_array.filter((x:any)=>x.id == element.id);
      let comentario =  comentario_array.filter((x:any)=>x.id == element.id);
      if(periodo.length === 0) {
        this.toastr.info("Necesita completar el periodo", 'Info');
        flag_error = true;
        return;
      }
      if(periodo_fin.length === 0) {
        this.toastr.info("Necesita completar el periodo fin", 'Info');
        flag_error = true;
        return;
      }
      if(difusion.length === 0) {
        this.toastr.info("Necesita seleccionar la difusion", 'Info');
        flag_error = true;
        return;
      }
      if(medio.length === 0) {
        this.toastr.info("Necesita completar el medio", 'Info');
        flag_error = true;
        return;
      }
      // if(comentario.length === 0) {
      //   this.toastr.info("Necesita completar el comentario", 'Info');
      //   flag_error = true;
      //   return;
      // }
      if(comentario.length === 0) {
        arrayValor.push({
          campaniaid: element.metaavancecampaniaid,
          denominacion : element.valor,
          periodo: periodo[0].valor,
          periodo_fin: periodo_fin[0].valor,
          difusion: difusion[0].valor,
          medios: medio[0].valor,
          comentario: "",
        });
      } else {
        arrayValor.push({
          campaniaid: element.metaavancecampaniaid,
          denominacion : element.valor,
          periodo: periodo[0].valor,
          periodo_fin: periodo_fin[0].valor,
          difusion: difusion[0].valor,
          medios: medio[0].valor,
          comentario: comentario[0].valor,
        });
      }
    });
    if(flag_error) {
      this.toastr.info("Necesita completar el periodo o medio", 'Error');
      this.modalService.showModalLoader(false);
      return;
    }
    let request : SaveMetasCampaniaDetalleRequest = {
      avanceid : this.metaavanceid ,
      avanceperiodoid : this.cmap,
      arrayrpta : arrayValor
    }
    this.metasFisicasService.saveCampaniaDetalle(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.code === 200) {
        if(result.result[0].codigo === 0) {
          this.toastr.info(result.result[0].mensaje, 'Error');
        } else {
          this.toastr.success('Se guardo correctamente!', 'Exitoso');
        }
      } else {
        this.toastr.info(result.result[0].mensaje, 'Error');
      }
      this.cargarData()
    });
  }
  changeDifusion(event : any) {
    this.listMediosFilter = [];
    this.listDifusDescripcion= [];
    event.forEach((x:any)=> {
      this.listDifusDescripcion.push({
        "codigo" : x,
        "descripcion" : this.listDifus.find((f:any) => f.codigo === x)?.descripcion
      });
    });
    this.listMediosFilter = this.listMedios.filter((x:any)=> event.includes(x.dependencia));
  }
  getMediosPorGrupo(codigo: string) {
    return this.listMediosFilter.filter((f:any) => f.dependencia === codigo);
  }
  backForm() {
    this.location.back();
  }
}
