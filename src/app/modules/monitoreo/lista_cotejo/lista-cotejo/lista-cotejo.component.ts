import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { Location } from '@angular/common';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { forkJoin } from 'rxjs';
import { ModalService } from 'src/app/services/modal/modal.service';
import { saveAs } from 'file-saver';
import { ToastrService } from 'ngx-toastr';
import * as moment from 'moment';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { map, pairwise, startWith, skip } from 'rxjs/operators';

@Component({
  selector: 'app-lista-cotejo',
  templateUrl: './lista-cotejo.component.html',
  styleUrls: ['./lista-cotejo.component.css']
})
export class ListaCotejoComponent implements OnInit {
  loading = true;
  formularioId : Number;
  encuestaId: Number;
  listPregunta : any = [];
  listRespuesta : any = [];
  listRespuestaDetalle : any = [];
  cantCampanias : number;
  arrayCampania : any[] = [];
  campaignForm : any;
  arrayEstrategias : any[] = [];
  cotejoFormGroup : any;
  flagEdit : boolean;
  filePlan : any[];
  fileIniPlan : any[];
  campaignEstrategia : any;
  fileDelete : any[];
  listBlockAll : any[] = [];

  constructor(private route: ActivatedRoute,
    private homeViewComponentComponent:HomeViewComponentComponent,
    public modalService : ModalService,
    private location: Location,
    private toastr: ToastrService,
    private parametroService : ParametroService,
    private monitoreoService : MonitoreoService,
    private _formBuilder: FormBuilder
  ) {
    this.encuestaId = 0;
    this.cantCampanias = 0;
    this.formularioId = 0;
    this.flagEdit = true;
    this.arrayCampania = [];
    this.filePlan = [];
    this.fileIniPlan = [];
    this.arrayEstrategias = [];
    this.fileDelete = [];
    this.listBlockAll = [];
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['encuestaId']);
      this.encuestaId = Number(formularioParms);
    });
    this.formularioId = this.homeViewComponentComponent.formulario();
    let parametro = new GetParametroRequest();
    parametro.parametros = "ESTRAT";
    this.arrayEstrategias = [];
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.arrayEstrategias = result.filter(x=>x.dtipo == "ESTRAT" && x.estado == 1);
    });
    this.cargarData();
  }

  cargarData() {
    this.listPregunta = [];
    this.listRespuesta = [];
    this.listRespuestaDetalle = [];
    this.arrayCampania = [];
    this.filePlan = [];
    this.fileIniPlan = [];
    this.fileDelete = [];
    let request : any = {
      "cencuesta" : this.encuestaId
    }
    this.cotejoFormGroup = new FormGroup({});
    let source = [this.monitoreoService.listPregunta(this.encuestaId),
      this.monitoreoService.listRespuesta(request),
      this.monitoreoService.listRespuestaDetalle(request)
    ];
    forkJoin(source).subscribe(result => {
      this.loading = false;
      this.listPregunta = result[0];
      this.listRespuesta = result[1];
      this.listRespuestaDetalle = result[2];
      this.cargaFormGroup(result[1]);
    });
  }

  cargaFormGroup(listRespuesta : any) {
    let group : any ={};
    let label : string = "";
    listRespuesta.forEach((element:any) => {
      label = element.calternativa.toString();
      if(element.flag_campo_obligatorio) {
        if (element.tipo_alternativa === "radio") {
          label = element.cpregunta.toString()+"_radio";
          if(group[label] === undefined || group[label].value != (Number(element.calternativa) === Number(element.calternativa_respuesta) ? element.calternativa:group[label].value)) {
            group[label]=new FormControl({value: Number(element.calternativa) === Number(element.calternativa_respuesta) ? element.calternativa : '',disabled:!this.flagEdit},Validators.required);
          }
        } else if(element.tipo_alternativa === "text" || element.tipo_alternativa === "textarea") {
          label = element.calternativa.toString()+"_text";
          group[label]=new FormControl({value:element.respuesta,disabled:!this.flagEdit},Validators.required);
          if(element.calternativa_dependencia == -1) {
            this.addEstrategiaFirstLoad(element.respuesta, element.calternativa);
          }
        } else if (element.tipo_alternativa === "date") {
          label = element.calternativa.toString()+"_date";
          if(element.respuesta !== ""){
            element.respuesta += " 01:00";
            let fecha : Date = new Date(element.respuesta);
            group[label]=new FormControl({value :fecha,disabled:!this.flagEdit},Validators.required);
          } else {
            group[label]=new FormControl({value:"",disabled:!this.flagEdit},Validators.required);
          }
        } else if (element.tipo_alternativa === "files") {
          label = element.calternativa.toString()+"_files";
          if(element.respuesta != "" && element.calternativa === element.calternativa_respuesta) {
            group[label]=new FormControl({value:element.respuesta,disabled:!this.flagEdit},Validators.required);
            this.fileIniPlan.push({
              calternativa: element.calternativa,
              ruta_archivo : element.respuesta
            });
          } else {
            group[label]=new FormControl({value:"",disabled:!this.flagEdit},Validators.required);
          }
        } else {
          if (element.calternativa === element.calternativa_respuesta) {
            group[label]=new FormControl({value:element.calternativa,disabled:!this.flagEdit},Validators.required);
          } else {
            group[label]=new FormControl({value:'',disabled:!this.flagEdit},Validators.required);
          }
        }
      } else {
        if (element.tipo_alternativa === "radio") {
          label = element.cpregunta.toString()+"_radio";
          if(group[label] === undefined || group[label].value != (Number(element.calternativa) === Number(element.calternativa_respuesta) ? element.calternativa:group[label].value)) {
            group[label]=new FormControl({value: Number(element.calternativa) === Number(element.calternativa_respuesta) ? element.calternativa : '',disabled:!this.flagEdit});
          }
        } else if(element.tipo_alternativa === "text" || element.tipo_alternativa === "textarea") {
          label = element.calternativa.toString()+"_text";
          group[label]=new FormControl({value:element.respuesta,disabled:!this.flagEdit});
          if(element.calternativa_dependencia == -1) {
            this.addEstrategiaFirstLoad(element.respuesta, element.calternativa);
          }
        } else if (element.tipo_alternativa === "date") {
          label = element.calternativa.toString()+"_date";
          if(element.respuesta !== ""){
            element.respuesta += " 01:00";
            let fecha : Date = new Date(element.respuesta);
            group[label]=new FormControl({value :fecha,disabled:!this.flagEdit});
          } else {
            group[label]=new FormControl({value:"",disabled:!this.flagEdit});
          }
        } else if (element.tipo_alternativa === "file") {
          label = element.calternativa.toString()+"_files";
          if(element.respuesta != "" && element.calternativa === element.calternativa_respuesta) {
            group[label]=new FormControl({value:element.respuesta,disabled:!this.flagEdit});
            this.fileIniPlan.push({
              calternativa: element.calternativa,
              ruta_archivo : element.respuesta
            });
          } else {
            group[label]=new FormControl({value:"",disabled:!this.flagEdit});
          }
        } else {
          if (element.calternativa === element.calternativa_respuesta) {
            group[label]=new FormControl({value:element.calternativa,disabled:!this.flagEdit});
          } else {
            group[label]=new FormControl({value:'',disabled:!this.flagEdit});
          }
        }
      }
      label = element.calternativa.toString();
      if(element.flag_alt_extra) {
        if (element.tipo_alt_extra === "radio") {
          label = element.cpregunta.toString()+"_radio_extra";
          if(group[label] === undefined || group[label].value != (Number(element.calternativa) === Number(element.calternativa_respuesta) ? element.calternativa:group[label].value)) {
            group[label]=new FormControl({value: Number(element.calternativa) === Number(element.calternativa_respuesta) ? element.calternativa : '',disabled:!this.flagEdit},element.flag_campo_obligatorio?Validators.required:null);
          }
        } else if(element.tipo_alt_extra === "text" || element.tipo_alt_extra === "textarea") {
          group[label]=new FormControl({value:element.respuesta_extra,disabled:!this.flagEdit},Validators.required);
        } else if (element.tipo_alt_extra === "date") {
          label = element.calternativa.toString()+"_date_extra";
          if(element.respuesta_extra !== ""){
            element.respuesta_extra += " 01:00";
            let fecha : Date = new Date(element.respuesta_extra);
            group[label]=new FormControl({value :fecha,disabled:!this.flagEdit},Validators.required);
          } else {
            group[label]=new FormControl({value:"",disabled:!this.flagEdit},Validators.required);
          }
        } else if (element.tipo_alt_extra === "file") {
          label = element.calternativa.toString()+"_file_extra";
          if(element.respuesta_extra.toString() != "" && Number(element.calternativa) === Number(element.calternativa_respuesta)) {
            group[label]=new FormControl({value:element.respuesta_extra,disabled:!this.flagEdit});
            this.fileIniPlan.push({
              calternativa: element.calternativa,
              ruta_archivo : element.respuesta_extra
            });
          } else {
            group[label]=new FormControl({value:'',disabled:!this.flagEdit});
          }
        } else {
          if (element.calternativa === element.calternativa_respuesta) {
            group[label]=new FormControl({value:element.calternativa,disabled:!this.flagEdit},Validators.required);
          } else {
            group[label]=new FormControl({value:'',disabled:!this.flagEdit},Validators.required);
          }
        }
      }
      if(element.calternativa_dependencia != 0 && element.calternativa_dependencia != -1 && element.calternativa === element.calternativa_respuesta) {
        this.listBlockAll.push({
          "cpregunta": listRespuesta.find((x:any)=>x.calternativa === element.calternativa_dependencia).cpregunta,
          "cpregunta_ant" : element.cpregunta,
          "calternativa": element.calternativa
        });
      }
    });
    this.cotejoFormGroup = new FormGroup(group);
  }

  addEstrategiaFirstLoad(cantCampanias : number, calternativa : number) {
    if(this.listRespuestaDetalle.length) {
      const unique = [...new Set(this.listRespuestaDetalle.map((item:any) => item.respuesta))];
      this.cantCampanias = cantCampanias;
      let group : any ={};
      let groupEstr : any ={};
      let count : number = 1;
      unique.forEach((element:any) => {
        this.arrayCampania.push({
          denominacion : element,
          indexPosition : count,
          calternativa : calternativa
        });
        group["campaign"+count] = new FormControl({value:element,disabled:false});
        
        this.arrayEstrategias.forEach(estrat => {
          let flag_check :boolean = false;
          let index = this.listRespuestaDetalle.findIndex((x:any)=>x.respuesta === element && Number(x.cestrategia) === Number(estrat.codigo));
          flag_check = index != -1;
          groupEstr["estrateg_"+estrat.codigo.toString()+'_'+ count.toString()] = new FormControl({value:flag_check,disabled:false});
        });
        count++;
      });
      this.campaignForm = new FormGroup(group);
      this.campaignEstrategia = new FormGroup(groupEstr);
    } else {
      this.campaignForm = new FormGroup({});
      this.campaignEstrategia = new FormGroup({});
    }
  }

  changeOption(event : any, cpregunta : number) {
    let listAlternativa = this.listRespuesta.filter((x:any)=>x.calternativa === event.value);
    let listBlockAlternativa = this.listRespuesta.filter((x:any)=>x.calternativa_dependencia === event.value);
    let listBlock = this.listBlockAll.filter(x=>x.cpregunta === cpregunta);
    if(listAlternativa.length > 0) {
      let cpregunta = listAlternativa[0].cpregunta;
      let alternativas = this.listRespuesta.filter((x:any)=>x.cpregunta === cpregunta);
      alternativas.forEach((element:any) => {
        if(element.calternativa === event.value) {
          if(element.flag_alt_extra) {
            switch(element.tipo_alt_extra) {
              case 'radio':
                this.cotejoFormGroup.get(element.cpregunta.toString()+'_radio_extra').setValidators([Validators.required]);
                this.cotejoFormGroup.get(element.cpregunta.toString()+'_radio_extra').updateValueAndValidity(); 
                break;
              case 'text' :
                this.cotejoFormGroup.get(element.calternativa.toString()+'_extras').setValidators([Validators.required]);
                this.cotejoFormGroup.get(element.calternativa.toString()+'_extras').updateValueAndValidity();
                break;
              case 'date' :
                this.cotejoFormGroup.get(element.calternativa.toString()+'_date_extra').setValidators([Validators.required]);
                this.cotejoFormGroup.get(element.calternativa.toString()+'_date_extra').updateValueAndValidity();
                break;
              case 'file' :
                this.cotejoFormGroup.get(element.calternativa.toString()+'_file_extra').setValidators([Validators.required]);
                this.cotejoFormGroup.get(element.calternativa.toString()+'_file_extra').updateValueAndValidity();
                break;
            }
          }
        } else {
          if(element.flag_alt_extra) {
            switch(element.tipo_alt_extra) {
              case 'radio':
                this.cotejoFormGroup.get(element.cpregunta.toString()+'_radio_extra').setValidators([Validators.nullValidator]);
                this.cotejoFormGroup.get(element.cpregunta.toString()+'_radio_extra').updateValueAndValidity(); 
                break;
              case 'text' :
                this.cotejoFormGroup.get(element.calternativa.toString()+'_extras').setValidators([Validators.nullValidator]);
                this.cotejoFormGroup.get(element.calternativa.toString()+'_extras').updateValueAndValidity();
                break;
              case 'date' :
                this.cotejoFormGroup.get(element.calternativa.toString()+'_date_extra').setValidators([Validators.nullValidator]);
                this.cotejoFormGroup.get(element.calternativa.toString()+'_date_extra').updateValueAndValidity();
                break;
              case 'file' :
                this.cotejoFormGroup.get(element.calternativa.toString()+'_file_extra').setValidators([Validators.nullValidator]);
                this.cotejoFormGroup.get(element.calternativa.toString()+'_file_extra').setValue('');
                this.cotejoFormGroup.get(element.calternativa.toString()+'_file_extra').updateValueAndValidity();
                let index = this.filePlan.findIndex((f:any) => f.calternativa === element.calternativa);
                if(index !== -1) {
                  this.filePlan.splice(index,1);
                } else {
                  let indexIni = this.fileIniPlan.findIndex((f:any) => f.calternativa === element.calternativa);
                  if(indexIni !== -1) {
                    this.fileDelete.push({
                      calternativa: element.calternativa,
                      ruta_archivo : element.respuesta_extra
                    })
                  }
                }
                break;
            }
          }
        }
      });
    }
    if(listBlockAlternativa.length > 0) {
      listBlockAlternativa.forEach((element:any) => {
        if(this.listBlockAll.find((x:any)=>x.cpregunta === cpregunta).length === 0) {
          this.listBlockAll.push({
            "cpregunta": cpregunta,
            "cpregunta_ant" : element.cpregunta,
            "calternativa": element.calternativa
          });
        }
        this.cotejoFormGroup.get(element.cpregunta.toString()+'_radio').setValue('');
        this.cotejoFormGroup.get(element.cpregunta.toString()+'_radio').disable();
      });
    }
    if(listBlock.length > 0 && listBlockAlternativa.length === 0) {
      const valoresAEliminar = new Set(listBlock.map(u => u.cpregunta));
      listBlock.forEach((element:any) => {
        this.cotejoFormGroup.get(element.cpregunta_ant.toString()+'_radio').enable();
      })
      this.listBlockAll = this.listBlockAll.filter(x=> valoresAEliminar.has(x.cpregunta));
    }
  }

  addFileCampaing(event : any, calternativa : number) {
    this.cantCampanias = event.target.value;
    if(event.target.value != "" && Number(event.target.value) === 0) {
      this.arrayCampania = [];
    }
    for (let i = 0;i<event.target.value;i++) {
      if(this.arrayCampania.length < i+1) {
        this.arrayCampania.push({
          denominacion : "",
          indexPosition : i + 1,
          calternativa : calternativa
        });
      } else {
        if(event.target.value == (i + 1) && this.arrayCampania.length > event.target.value) {
          this.arrayCampania.splice(i+1,this.arrayCampania.length);
        }
      }
    }
    let group : any ={};
    let groupEstr : any ={};
    let count : number = 1;
    this.arrayCampania.forEach(x => {
      group["campaign"+count] = new FormControl({value:"",disabled:false});
      count++;
      this.arrayEstrategias.forEach(item => {
        groupEstr["estrateg_"+item.codigo.toString()+'_'+x.denominacion.toString()] = new FormControl({value:false,disabled:false});
      });
    });
    this.campaignForm = new FormGroup(group);
    this.campaignEstrategia = new FormGroup(groupEstr);
  }

  validateForm(respuesta : any) : boolean {
    return respuesta.calternativa_dependencia == -1 && this.arrayCampania.length > 0 && this.arrayCampania.filter(x=>x.denominacion === "").length === 0;
  }

  onFileSelected(event: any, type : string, calternativa : number, flag_extra : boolean) {
    if(event.target.files.length > 0) {
      let file = event.target.files[0] ?? null;
      let typeFile = type.toUpperCase() === "PDF" ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
      if(file.type === typeFile) {
        let index = this.filePlan.findIndex((f:any) => f.calternativa === calternativa);
        if(index !== -1) {
          this.filePlan[index].valor = file;
        } else {
          this.filePlan.push({
            calternativa: calternativa,
            valor : file
          });
        }
        if(flag_extra) {
          this.cotejoFormGroup.get(calternativa.toString()+'_file_extra').setValue(file);
        } else {
          this.cotejoFormGroup.get(calternativa.toString()+'_files').setValue(file);
        }
      } else {
        this.toastr.info("Solo se admite archivos "+type.toUpperCase()+"", 'Info');
      }
    }
  }

  onFileRemove(calternativa : number, flag_extra : boolean) {
    let index = this.filePlan.findIndex((f:any) => f.calternativa === calternativa);
    if(index !== -1) {
      this.filePlan.splice(index,1);
    }
    if(flag_extra) {
      this.cotejoFormGroup.get(calternativa.toString()+'_file_extra').setValue("");
    } else {
      this.cotejoFormGroup.get(calternativa.toString()+'_files').setValue("");
    }
  }

  saveListaCotejo() {
    this.modalService.showModalLoader(true);
    const formData = new FormData();
    let arrayValor : any = [];
    let arrayValorDetalle : any = [];
    let count = 0;
    let indexDelete : any = [];
    
    if(!this.cotejoFormGroup.valid) {
      this.modalService.showModalLoader(false);
      this.toastr.error('Falta completar los campos', 'Error');
      return;
    }
    
    Object.entries(this.campaignEstrategia.value).forEach(val=> {
      let split = val[0].split("_");
      if(val[1]) {
        let index = this.arrayCampania.findIndex(x=>x.indexPosition === Number(split[2]));
        arrayValorDetalle.push({
          calternativa : this.arrayCampania[index].calternativa,
          cestrategia : split[1],
          denominacion: this.arrayCampania[index].denominacion
        });
      }
    });
    Object.entries(this.cotejoFormGroup.value).forEach(val=> {
      if(val[1] !== "") {
        if(val[0].indexOf('_radio') !== -1) {
          arrayValor.push({
            respuesta: String(val[1]),
            descripcion: "",
            descripcionextra: ""
          });
        } else if(val[0].indexOf('_date') !== -1) {
          if(String(val[1]) !==""){
            let fecha = moment(String(val[1])).format('YYYY-MM-DD');
            let valor = val[0].replace("_date","");
            arrayValor.push({
              respuesta: String(valor),
              descripcion: fecha,
              descripcionextra: ""
            });
          }
        } else if(val[0].indexOf('_files') !== -1) {
          let idFile = val[0].replace('_files','');
          let index = this.filePlan.findIndex((f:any) => Number(f.calternativa) === Number(idFile));
          if(index != -1) {
            let fileUpload = <File>this.filePlan[index].valor;
            formData.append('file',fileUpload,fileUpload.name);
            arrayValor.push({
              respuesta: idFile,
              descripcion: "",
              descripcionextra: ""
            });
          }
        } else if(val[0].indexOf('_text') !== -1) {
          let valor = val[0].replace("_text","");
          arrayValor.push({
            respuesta: String(valor),
            descripcion: String(val[1]),
            descripcionextra: ""
          });
        }
        if(val[0].indexOf('_radio_extra') !== -1) {
          let index = arrayValor.findIndex((f:any) => f.respuesta === String(val[1]));
          if(index !== -1){
            arrayValor[index].descripcionextra = String(val[1]);
          }
        } else if(val[0].indexOf('_date_extra') !== -1){
          let valor = val[0].replace("_date_extra","");
          let index = arrayValor.findIndex((f:any) => f.respuesta === String(valor));
          if(index !== -1) {
            if(String(val[1]) !=="") {
              let fecha = moment(String(val[1])).format('YYYY-MM-DD');
              arrayValor[index].descripcionextra = fecha;
            }
          }
        } else if(val[0].indexOf('_file_extra') !== -1) {
          let idFile = val[0].replace('_file_extra','');
          let indexFile = this.filePlan.findIndex((f:any) => Number(f.calternativa) === Number(idFile));
          if(indexFile != -1) {
            let fileUpload = <File>this.filePlan[indexFile].valor;
            let index = arrayValor.findIndex((f:any) => f.respuesta === String(idFile));
            formData.append('file',fileUpload,fileUpload.name);
            if(index !== -1) {
              if(String(val[1]) !=="") {
                arrayValor[index].descripcionextra = fileUpload.name;
              }
            }
          } else {
            let indexArray = this.fileIniPlan.findIndex((f:any) => Number(f.calternativa) === Number(idFile));
            if(indexArray !== -1) {
              let index = arrayValor.findIndex((f:any) => f.respuesta === String(idFile));
              if(index !== -1) {
                if(String(val[1]) !=="") {
                  arrayValor[index].descripcionextra = this.fileIniPlan[indexArray].ruta_archivo;
                }
              }
            }
          }
        }  else if(val[0].indexOf('_text_extra') !== -1) {
          let valor = val[0].replace("_text_extra","");
          let index = arrayValor.findIndex((f:any) => f.respuesta === String(valor));
          if(index !== -1){
            arrayValor[index].descripcionextra = String(val[1]);
          }
        } else if(val[0].indexOf('_extras') !== -1) {
          let valor = val[0].replace("_extras","");
          let index = arrayValor.findIndex((f:any) => f.respuesta === String(valor));
          if(index !== -1) {
            arrayValor[index].descripcionextra = String(val[1]);
          }
        }
      }
    });
    
    this.fileIniPlan.forEach(x=>{
      let indexArray = this.filePlan.findIndex(f=>f.calternativa == x.calternativa);
      if(indexArray == -1) {
        indexDelete.push(x.calternativa);
      }
      count++;
    });
    indexDelete.forEach((x:any)=>{
      let indexArray = this.fileIniPlan.findIndex(f=>f.calternativa == x);
      this.fileIniPlan.splice(indexArray,1);
    });
    if(this.fileDelete.length > 0) {
      this.fileDelete.forEach(element=>{
        this.fileIniPlan.push({
          calternativa: element.calternativa,
          ruta_archivo : element.ruta_archivo
        });
      })
    }
    let request : any = {
      cencuesta: this.encuestaId,
      arrayrpta: arrayValor,
      arrayrpta_det : arrayValorDetalle,
      arrayfile_delete : this.fileIniPlan
    }
    formData.append('arrayval',JSON.stringify(request));
    this.monitoreoService.saveListaCotejo(formData).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.result.mensaje == "OK") {
        this.cargarData();
        this.toastr.success('Se guardo correctamente!', 'Exitoso');
      } else {
        this.toastr.info(result.result.mensaje, 'Error');
      }
    });
  }

  addNameCampaign(event : any, position : number) {
    this.arrayCampania[position].denominacion = event.target.value;
    let groupEstr : any ={};
    if(this.arrayCampania.length > 0 && this.arrayCampania.filter(x=>x.denominacion === "").length === 0) {
      this.campaignEstrategia.reset();
      this.arrayCampania.forEach(x => {
        this.arrayEstrategias.forEach(item => {
          groupEstr["estrateg_"+item.codigo.toString()+'_'+x.indexPosition.toString()] = new FormControl({value:false,disabled:false});
        });
      });
      this.campaignEstrategia = new FormGroup(groupEstr);
    }
  }

  pdfExport() {
    this.modalService.showModalLoader(true);
    this.monitoreoService.exportarListaCotejo(this.encuestaId).subscribe((blob:Blob) => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"ListaCotejo.pdf");
    });
  }
  backForm() {
    this.location.back();
  }

  onKeyPress(event: KeyboardEvent): boolean {
    const charCode = event.charCode || event.keyCode;
    // Permitir solo los números (0-9)
    if (charCode >= 48 && charCode <= 57) {
      return true;
    }
    return false;  // Evitar otras teclas
  }

  onPaste(event: ClipboardEvent): void {
    event.preventDefault();  // Prevenir el pegado
  }
}
