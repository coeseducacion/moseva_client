import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { Location } from '@angular/common';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { FormControl, FormGroup } from '@angular/forms';
import { ModalService } from 'src/app/services/modal/modal.service';

@Component({
  selector: 'app-seguridad-metas-fisicas',
  templateUrl: './seguridad-metas-fisicas.component.html',
  styleUrls: ['./seguridad-metas-fisicas.component.css']
})
export class SeguridadMetasFisicasComponent implements OnInit {
  cmap : number;
  dreid : number;
  metaid : number;
  formularioId: Number;
  loading : boolean;
  tableDispositivos : any[] = [];
  dispoFormGroup : any;
  constructor(private route: ActivatedRoute,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private toastr: ToastrService,
    private router: Router,
    public modalService : ModalService,
    private metasFisicasService : MetasFisicasService,
    private location: Location) {
      this.cmap = 0;
      this.dreid = 0;
      this.metaid = 0;
      this.formularioId = 0;
      this.loading = true;
    }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['cmap']);
      if(formularioParms.split("_").length>1){
        this.metaid = Number(formularioParms.split("_")[0]);
        this.cmap = Number(formularioParms.split("_")[1]);
        this.dreid = formularioParms.split("_")[2] == undefined ? 0 : Number(formularioParms.split("_")[2]);
      }
    });
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.dispoFormGroup = new FormGroup({});
    this.cargarData();
  }
  cargarData() { 
    this.metasFisicasService.getDispositivoProgramado(this.metaid, this.dreid).subscribe(result => {
      this.tableDispositivos = result;
      this.formgroupdispositivo(result);
      this.loading = false;
    });
  }
  formgroupdispositivo(result : any) {
    let group : any ={};
    result.forEach((x : any)=>{
      group[x.dispositivoid.toString()+"_"+x.cugel.toString()+"_compra"] = new FormControl({value:x.estado_compra,disabled:false});
      group[x.dispositivoid.toString()+"_"+x.cugel.toString()+"_instal"] = new FormControl({value:x.estado_instalacion,disabled:false});
      group[x.dispositivoid.toString()+"_"+x.cugel.toString()+"_program"] = new FormControl({value:x.programacion_anual,disabled:false});
    });
    this.dispoFormGroup = new FormGroup(group);
  }
  saveDatosProg() {
    this.modalService.showModalLoader(true);
    let arrayValor : any = [];
    let compra_array : any = [];
    let instal_array : any = [];
    let program_array : any = [];
    let flag_error : boolean = false;
    Object.entries(this.dispoFormGroup.value).forEach(val=> {
      if(val[1] !== "" && val[1] !== null && val[1] !== "null" && val[1] !== undefined) {
        if(val[0].indexOf('_compra') !== -1) {
          let id_split =  val[0].split("_");
          let dispositivoid = id_split[0];
          let ugel = id_split[1];
          compra_array.push({
            metasdispositivoid : dispositivoid,
            ugelid : ugel,
            valor : val[1]
          })
        }
        if(val[0].indexOf('_instal') !== -1) {
          let id_split =  val[0].split("_");
          let dispositivoid = id_split[0];
          let ugel = id_split[1];
          instal_array.push({
            metasdispositivoid : dispositivoid,
            ugelid : ugel,
            valor : val[1]
          })
        }
        if(val[0].indexOf('_program') !== -1) {
          let id_split =  val[0].split("_");
          let dispositivoid = id_split[0];
          let ugel = id_split[1];
          program_array.push({
            metasdispositivoid : dispositivoid,
            ugelid : ugel,
            valor : val[1]
          })
        }
      }
    });
    compra_array.forEach((element:any) => {
      let instal =  instal_array.filter((x:any)=>x.ugelid == element.ugelid);
      let programa =  program_array.filter((x:any)=>x.ugelid == element.ugelid);
      if(instal.length === 0) {
        this.toastr.info("Necesita especificar el estado", 'Info');
        flag_error = true;
        return;
      }
      if(programa.length === 0) {
        this.toastr.info("Necesita especificar la programación", 'Info');
        flag_error = true;
        return;
      }
      arrayValor.push({
        metasdispositivoid: element.metasdispositivoid,
        estado_compra : element.valor,
        estado_instalaciona: instal[0].valor,
        ugelid: element.ugelid,
        programado: programa[0].valor,
      });
    });
    if(!flag_error) {
      let request : any = {
        metaperiodoid : this.cmap,
        arrayrpta: arrayValor,
      }
      this.metasFisicasService.saveProgramacionDispositivo(request).subscribe(result => {
        this.modalService.showModalLoader(false);
        if(result.codigo === 1) {
          this.toastr.success('Se guardo correctamente!', 'Exitoso');
        } else {
          this.toastr.info(result.result[0].mensaje, 'Error');
        }
        this.cargarData();
      });
    }else {
      this.modalService.showModalLoader(false);
    }
  }
  backForm() {
    this.location.back();
  }

}
