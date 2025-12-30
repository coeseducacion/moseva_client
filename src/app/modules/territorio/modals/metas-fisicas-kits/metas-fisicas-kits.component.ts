import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ItemTableDispositivosViewmodel } from '../../viewmodels/item-table-dispositivos.viewmodel';
import { ModalService } from 'src/app/services/modal/modal.service';
import * as moment from 'moment';
import { ToastrService } from 'ngx-toastr';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-metas-fisicas-kits',
  templateUrl: './metas-fisicas-kits.component.html',
  styleUrls: ['./metas-fisicas-kits.component.css']
})
export class MetasFisicasKitsComponent implements OnInit {
  firstFormGroup : FormGroup;
  listTableDispositivosDetalle : any[] = [];
  listActaDetail : any[] = [];
  step : number;
  stepPlan : number;
  loading : any;

  constructor(private fb: FormBuilder,
    private metasFisicasService : MetasFisicasService,
    private toastr: ToastrService,
    public modalService : ModalService,
    private sanitizer:DomSanitizer,
    @Inject(MAT_DIALOG_DATA) public data: ItemTableDispositivosViewmodel) {
    this.firstFormGroup = this.fb.group({});
    this.step = 0;
    this.stepPlan = 0;
    this.loading = true;
  }

  ngOnInit(): void {
    this.cargarData();
  }

  cargarData() {
    let metasseguridadid = this.data.metasseguridadid;
    this.metasFisicasService.getKitsDispositivos(metasseguridadid).subscribe(result => {
      this.loading = false;
      const values = Object.values(
        result.reduce((a:any, b:any) => {
          if (!a[b.director]) a[b.director] = b 
            return a
         }, {})
      )
      this.listActaDetail = values;
      this.listTableDispositivosDetalle = result;
      this.formgroupdetail(result);
    }, error => {
      this.loading = false;
    });
  }

  saveDetailDispo() {
    this.modalService.showModalLoader(true);
    let arrayValor : any = [];
    let cantidad_array : any = [];
    let fecha_array : any = [];
    let flag_error : boolean = false;
    Object.entries(this.firstFormGroup.value).forEach(val=> {
      if(val[1] !== "" && val[1] !== null && val[1] !== "null" && val[1] !== undefined && val[1] !== 0) {
        if(val[0].indexOf('_cantidad') !== -1){
          let id_split =  val[0].split("_");
          let seguridaddetalleid = id_split[0];
          let dispositivoid = id_split[1];
          cantidad_array.push({
            dispositivoid: dispositivoid.toString(),
            seguridaddetalleid: seguridaddetalleid.toString(),
            valor : val[1]
          });
        }
        if(val[0].indexOf('_fecha') !== -1){
          let id_split =  val[0].split("_");
          let seguridaddetalleid = id_split[0];
          let dispositivoid = id_split[1];
          let fecha = moment(String(val[1])).format('YYYY-MM-DD');
          fecha_array.push({
            dispositivoid: dispositivoid.toString(),
            seguridaddetalleid: seguridaddetalleid.toString(),
            valor : fecha
          });
        }
      }
    });
    cantidad_array.forEach((element:any) => {
      let fecha =  fecha_array.filter((x:any)=>x.dispositivoid == element.dispositivoid);
      if(fecha.length === 0) {
        this.toastr.info("Necesita completar la fecha", 'Info');
        flag_error = true;
      }
      arrayValor.push({
        seguridaddetalleid : element.seguridaddetalleid,
        dispositivoid: element.dispositivoid,
        cantidad: element.valor,
        fecha: fecha[0].valor,
      });
    });
    if(!flag_error) {
      let request : any = {
        seguridadid :this.data.metasseguridadid,
        arrayrpta : arrayValor
      }
      this.metasFisicasService.saveDetailDispositivos(request).subscribe(result => {
        if(result.code === 200) {
          if(result.result.length > 0) {
            if(result.result[0].codigo === 1) {
              this.cargarData();
              this.toastr.success('Se agrego exitosamente!', 'Exitoso');
            } else {
              this.toastr.error(result.result[0].mensaje, 'Error');
            }
          }
        }
        this.modalService.showModalLoader(false);
      }, error => {
        this.modalService.showModalLoader(false);
      });
    } else {
      this.modalService.showModalLoader(false);
    }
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

  setStep(index: number) {
    this.step = index;
  }

  setStepPlan(index: number) {
    this.stepPlan = index;
  }

  formgroupdetail(result: any[]) {
    let group : any ={};
    result.forEach(x=>{
      group[x.seguridaddetalleid.toString()+"_"+x.dispositivoid.toString()+"_cantidad"] = new FormControl({value:x.cantidad,disabled:true});
      group[x.seguridaddetalleid.toString()+"_"+x.dispositivoid.toString()+"_fecha"] = new FormControl({value:x.fecha_instalada,disabled:true});
    });
    this.firstFormGroup = new FormGroup(group);
  }

}
