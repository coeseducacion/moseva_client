import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { Location } from '@angular/common';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ToastrService } from 'ngx-toastr';
import { FormControl, FormGroup } from '@angular/forms';
import { ModalService } from 'src/app/services/modal/modal.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-ejecucion-emss-view',
  templateUrl: './ejecucion-emss-view.component.html',
  styleUrls: ['./ejecucion-emss-view.component.css']
})
export class EjecucionEmssViewComponent implements OnInit {
  cmap : number;
  formularioId: Number;
  loading : boolean;
  periodo : string;
  listEmss : any;
  filePlan : any;
  emssFormGroup : any;
  flagEdit : boolean;
  fileIniPlan : any;
  fileDelete : any;

  constructor(private route: ActivatedRoute,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private metasFisicasService : MetasFisicasService,
    private toastr: ToastrService,public modalService : ModalService,
    private location: Location) {
      this.cmap = 0;
      this.formularioId = 0;
      this.periodo = "";
      this.loading = true;
      this.filePlan = [];
      this.emssFormGroup = new FormGroup({});
      this.flagEdit = false;
      this.fileIniPlan = [];
      this.fileDelete = [];
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['cmap']);
      if(formularioParms.split('_').length>1) {
        let parms : string[] = formularioParms.split('_');
        this.cmap = Number(parms[0]);
        this.periodo = parms[1];
      }
    });
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.cargarData();
  }

  cargarData() {
    let request = {
      "trimestre": this.periodo,
      "cperiodo": this.cmap
    }
    this.metasFisicasService.listEmss(request).subscribe(result => {
      this.loading = false;
      this.listEmss = result;
      this.cargaFormGroup(result);
    }, error => {
      this.loading = false;
    });    
  }

  cargaFormGroup(listRespuesta : any) {
    this.emssFormGroup = new FormGroup({});
    let group : any ={};
    let label : string = "";
    listRespuesta.forEach((element:any) => {
      label = element.cemss.toString()+"_"+element.cmes.toString();
      group[label]=new FormControl({value:element.url_archivo,disabled:!this.flagEdit});
      this.fileIniPlan.push({
        cemss: element.cemss,
        cmes : element.cmes,
        valor : element.url_archivo
      });
    });
    this.emssFormGroup = new FormGroup(group);
  }

  onFileSelected(event: any,cemss : number, cmes : number) {
    if(event.target.files.length > 0) {
      let file = event.target.files[0] ?? null;
      if(file.type === "application/pdf") {
        let index = this.filePlan.findIndex((f:any) => Number(f.cmes) === Number(cmes));
        if(index !== -1) {
          this.filePlan[index].valor = file;
        } else {
          this.filePlan.push({
            cemss: cemss,
            cmes : cmes,
            valor : file
          });
        }
        this.emssFormGroup.get(cemss.toString()+"_"+cmes.toString()).setValue(file);
      } else {
        this.toastr.info("Solo se admite archivos PDF", 'Info');
      }
    }
  }

  onFileRemove(cemss : number, cmes : number) {
    let index = this.filePlan.findIndex((f:any) => Number(f.cmes) === Number(cmes));
    if(index !== -1) {
      this.filePlan.splice(index,1);
    }
    if(cemss !== 0) {
      this.fileDelete.push({
        "cmes" : cmes,
        "archivo" : this.emssFormGroup.get(cemss.toString()+"_"+cmes.toString()).value
      });
    }
    this.emssFormGroup.get(cemss.toString()+"_"+cmes.toString()).setValue("");
  }

  saveEmss() {
    const formData = new FormData();
    let arrayValor : any = [];
    let indexDelete : any = [];
    this.modalService.showModalLoader(true);
    Object.entries(this.emssFormGroup.value).forEach(val=> {
      let split = val[0].split("_");
      if(val[1] !== "") {
        let index = this.filePlan.findIndex((f:any) => Number(f.cmes) === Number(split[1]));
        if(index !== -1) {
          let fileUpload = <File>this.filePlan[index].valor;
          formData.append('file',fileUpload,fileUpload.name);
          arrayValor.push({
            cemss: split[0],
            cmes: split[1],
            archivo: fileUpload.name
          });
        } else {
          arrayValor.push({
            cemss: split[0],
            cmes: split[1],
            archivo: val[1]
          });
        }
      } else {
        arrayValor.push({
          cemss: split[0],
          cmes: split[1],
          archivo: ""
        });
      }
    });
    this.fileIniPlan.forEach((x:any)=>{
      let indexArray = this.filePlan.findIndex((f:any)=>f.cmes == x.cmes && x.archivo != "");
      if(indexArray == -1) {
        indexDelete.push(x.cmes)
      }
    });
    indexDelete.forEach((x:any)=>{
      let indexArray = this.fileIniPlan.findIndex((f:any)=>f.cmes == x);
      this.fileIniPlan.splice(indexArray,1);
    });
    this.fileDelete.forEach((element:any) => {
      let indexArray = this.filePlan.findIndex((f:any)=>f.cmes == element.cmes && f.archivo != "");
      if(indexArray == -1) {
        this.fileIniPlan.push({
          cemss: 0,
          cmes: element.cmes,
          archivo: element.archivo
        }) 
      }
    });
    let request : any = {
      cperiodo: this.cmap,
      arrayrpta: arrayValor,
      arrayfile_delete : this.fileIniPlan
    }
    formData.append('arrayval',JSON.stringify(request));
    this.metasFisicasService.saveEmss(formData).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.result.mensaje == "OK") {
        this.cargarData();
        this.toastr.success('Se guardo correctamente!', 'Exitoso');
      } else {
        this.toastr.info(result.result.mensaje, 'Error');
      }
    });
  }

  backForm() {
    this.location.back();
  }
}
