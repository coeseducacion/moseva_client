import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HomeViewComponentComponent } from '../../../home/home-view-component/home-view-component.component';
import { Location } from '@angular/common';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ListUgelCogirede } from 'src/app/agents/territorio/response/list-ugel-cogirede.response';
import { FormGroup, FormBuilder, FormControl, FormGroupDirective, NgForm, Validators } from '@angular/forms';
import * as moment from 'moment';
import { ToastrService } from 'ngx-toastr';
import { ErrorStateMatcher } from '@angular/material/core';
import { SaveccionesRequest } from 'src/app/agents/territorio/request/save-acciones-cogirede.request';
import { ListUgelPgrd } from 'src/app/agents/territorio/response/list-ugel-pgrd.response';
import { SaveccionesPgrdRequest } from 'src/app/agents/territorio/request/save-acciones-pgrd.request';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { ListUgelPco } from 'src/app/agents/territorio/response/list-ugel-pco.response';
import { SaveccionesPcoRequest } from 'src/app/agents/territorio/request/save-acciones-pco.request';
import { DomSanitizer } from '@angular/platform-browser';
import { ListUgelPc } from 'src/app/agents/territorio/response/list-ugel-pc.response';
import { SaveAccionesPcRequest } from 'src/app/agents/territorio/request/save-acciones-pc.request';
import { ListUgelPIE } from 'src/app/agents/territorio/response/list-ugel-pie.response';

export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-detalle-metas-fisicas',
  templateUrl: './detalle-metas-fisicas.component.html',
  styleUrls: ['./detalle-metas-fisicas.component.css']
})

export class DetalleMetasFisicasComponent implements OnInit {
  cmeta:number;
  formularioId: Number;
  lstCampanias : [] = [];
  cantCampanias : number = 0;
  arrayUgelCogirede : ListUgelCogirede[] = [];
  arrayUgelPgrd : ListUgelPgrd[] = [];
  arrayUgelPco : ListUgelPco[] = [];
  arrayUgelPc : ListUgelPc[] = [];
  arrayPeligros : any[] = [];
  arrayUgelPie : ListUgelPIE[] = [];
  loading : boolean;
  cogiredeFormGroup : any;
  pgrdFormGroup : any;
  pcoFormGroup : any;
  pcFormGroup : any;
  filePlan : any[];
  listUgelPorUsuario : any[];
  selectedPeligro : any;
  selectedTextPeligro : any;
  selectedTextUgel : any;
  titlePeriodo:string;
  pieFormGroup : any;
  lstDeleteCogirede : any[] = [];
  lstDeletePgrd : any[] = [];
  lstDeletePco : any[] = [];
  lstDeletePc : any[] = [];

  constructor(private fb: FormBuilder,
    private route: ActivatedRoute,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private formBuilder: FormBuilder,
    private router: Router,
    private metasFisicasService : MetasFisicasService,
    private parametroService : ParametroService,
    private toastr: ToastrService,
    public modalService : ModalService,
    private sanitizer:DomSanitizer,
    private location: Location) { 
    this.cmeta = 0;
    this.formularioId = 0;
    this.cantCampanias = 0;
    this.arrayUgelCogirede = [];
    this.arrayUgelPgrd = [];
    this.arrayUgelPco = [];
    this.arrayUgelPc = [];
    this.arrayUgelPie = [];
    this.loading = true;
    this.filePlan = [];
    this.listUgelPorUsuario = [];
    this.titlePeriodo = "";
  }

  ngOnInit(): void {
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.titlePeriodo = this.homeViewComponentComponent.setTrimestre();
    this.route.params.subscribe(params =>{
      let metaParms : string = String(params['cmeta']);
      this.cmeta = Number(metaParms);
    });
    this.cogiredeFormGroup = new FormGroup({});
    this.pgrdFormGroup = new FormGroup({});
    this.pcoFormGroup = new FormGroup({});
    this.pcFormGroup = new FormGroup({});
    this.pieFormGroup = new FormGroup({});
    this.cargarData();
  }

  cargarData() {
    let event = {
      tab : {textLabel : "cogirede"}
    }
    this.changePlan(event);
  }

  changePlan(event : any) {
    this.loading = true;
    this.arrayUgelCogirede = [];
    this.arrayUgelPgrd = [];
    this.arrayPeligros = [];
    this.arrayUgelPco = [];
    this.arrayUgelPc = [];
    this.arrayUgelPie = [];
    this.filePlan = [];
    switch(event.tab.textLabel) {
      case "cogirede" :
        this.cogiredeFormGroup = new FormGroup({});
        this.filePlan = [];
        let cperiodotrimestre = this.cmeta;
        this.metasFisicasService.listUgelCogirede(cperiodotrimestre).subscribe(result => {
          this.arrayUgelCogirede = result;
          this.formgroupcogirede(result);
        });
        break;
      case "pgrd" :
        this.pgrdFormGroup = new FormGroup({});
        this.filePlan = [];
        this.metasFisicasService.listUgelPgrd(this.cmeta).subscribe(result => {
          this.arrayUgelPgrd = result;
          this.formgrouppgrd(result)
        });
        break;
      case "pc" :
        this.pcFormGroup = new FormGroup({});
        this.filePlan = [];
        this.parametroService.listPeligros().subscribe(result=>{
          this.arrayPeligros = result;
        });
        this.parametroService.listUgelPorUsuario().subscribe(result => {
          this.listUgelPorUsuario = result;
        });
        this.metasFisicasService.listUgelPc(this.cmeta).subscribe(result => {
          this.arrayUgelPc = result;
          const unique = [...new Set(result.map(item => item.cpeligro))];
          unique.forEach(x=> {
            const getIndex = this.arrayPeligros.findIndex(obj => {
              return Number(obj.codigo) === x;
             });
             this.arrayPeligros[getIndex].estado = 0;
          })
          
          this.formgrouppc(result);
        });
        break;
      case "pco" :
        this.pcoFormGroup = new FormGroup({});
        this.filePlan = [];
        this.metasFisicasService.listUgelPco(this.cmeta).subscribe(result => {
          this.arrayUgelPco = result;
          this.formgrouppco(result);
        });
        break;
      case "pie" :
        this.pieFormGroup = new FormGroup({});
        this.filePlan = [];
        this.metasFisicasService.listUgelPIE(this.cmeta).subscribe(result => {
          this.arrayUgelPie = result;
          this.loading = false;
          this.formgroupie(result);
        });
        break;
    }
  }

  saveCogirede() {
    this.modalService.showModalLoader(true);
    let arrayValor : any = [];
    let arrayError : any = [];
    let nro_array : any = [];
    let ini_array : any = [];
    let fin_array : any = [];
    let file_array : any = [];
    let flag_error : boolean = false;
    let cleanTable : boolean = true;
    Object.entries(this.cogiredeFormGroup.value).forEach(val=> {
      if(val[1] !== "" && val[1] !== null && val[1] !== "null") {
        if(val[0].indexOf('_nro') !== -1) {
          let id_split =  val[0].split("_");
          let metagiredeid = id_split[0];
          let accionid = id_split[1];
          let ugelid = id_split[2];
          nro_array.push({
            ugelid: ugelid.toString(),
            accionid: accionid.toString(),
            giredeid : metagiredeid.toString(),
            valor : val[1]
          });
        }
        if(val[0].indexOf('_ini') !== -1) {
          let id_split =  val[0].split("_");
          let metagiredeid = id_split[0];
          let accionid = id_split[1];
          let ugelid = id_split[2];
          let fecha = moment(String(val[1])).format('YYYY-MM-DD');
          ini_array.push({
            ugelid: ugelid.toString(),
            accionid: accionid.toString(),
            giredeid : metagiredeid.toString(),
            valor : fecha
          });
        }
        if(val[0].indexOf('_fin') !== -1) {
          let id_split =  val[0].split("_");
          let metagiredeid = id_split[0];
          let accionid = id_split[1];
          let ugelid = id_split[2];
          let fecha = moment(String(val[1])).format('YYYY-MM-DD');
          fin_array.push({
            ugelid: ugelid.toString(),
            accionid: accionid.toString(),
            giredeid : metagiredeid.toString(),
            valor : fecha
          });
        }
        if(val[0].indexOf('_file') !== -1) {
          let id_split =  val[0].split("_");
          let metagiredeid = id_split[0];
          let accionid = id_split[1];
          let ugelid = id_split[2];
          if(String(val[1]).indexOf('Uploads/Planes') !== -1) {
            file_array.push({
              ugelid: ugelid.toString(),
              accionid: accionid.toString(),
              giredeid : metagiredeid.toString(),
              valor : null
            });
          } else {
            let file =  this.filePlan.filter((x:any)=>x.ugelid == ugelid);
            if(file.length === 0) {
              flag_error = true;
              const getIndex = this.arrayUgelCogirede.findIndex(obj => {
                return obj.ugelid.toString() === ugelid;
               });
               arrayError.push({
                mensaje : "Falta agregar el documento en la "+this.arrayUgelCogirede[getIndex].ugel,
              });
              return;
            }
            file_array.push({
              ugelid: ugelid.toString(),
              accionid: accionid.toString(),
              giredeid : metagiredeid.toString(),
              valor : file[0].valor
            });
          }
        }
        cleanTable = false;
      }
    });

    if(cleanTable) {
      if(this.lstDeleteCogirede.length > 0) {
        this.metasFisicasService.cleanCogirede(this.cmeta).subscribe(result => {
          this.modalService.showModalLoader(false);
          if(result.code === 200){
            this.toastr.success("Se eliminó correctamente", 'Exitoso');
          }
        });
        return;
      } else {
        this.modalService.showModalLoader(false);
      }
    }

    if(flag_error) {
      if(arrayError.length !== 0) {
        arrayError.forEach((element:any) => {
          this.toastr.info(element.mensaje, 'Info');
        });
      }
      this.modalService.showModalLoader(false);
      return;
    }

    const formData = new FormData();
    nro_array.forEach((element:any) => {
      let fech_ini =  ini_array.filter((x:any)=>x.ugelid == element.ugelid);
      let fech_fin =  fin_array.filter((x:any)=>x.ugelid == element.ugelid);
      let files =  file_array.filter((x:any)=>x.ugelid == element.ugelid);
      if(fech_ini.length === 0) {
        flag_error = true;
        const getIndex = this.arrayUgelCogirede.findIndex(obj => {
          return obj.ugelid.toString() === element.ugelid;
         });
         arrayError.push({
          mensaje : "Falta agregar la fecha inicio en la "+this.arrayUgelCogirede[getIndex].ugel,
        });
        return;
      }
      if(fech_fin.length === 0) {
        flag_error = true;
        const getIndex = this.arrayUgelCogirede.findIndex(obj => {
          return obj.ugelid.toString() === element.ugelid;
         });
         arrayError.push({
          mensaje : "Falta agregar la fecha fin en la "+this.arrayUgelCogirede[getIndex].ugel,
        });
        return;
      }
      if(files.length === 0) {
        flag_error = true;
        const getIndex = this.arrayUgelCogirede.findIndex(obj => {
          return obj.ugelid.toString() === element.ugelid;
         });
         arrayError.push({
          mensaje : "Falta agregar el documento en la "+this.arrayUgelCogirede[getIndex].ugel,
        });
        return;
      }

      if(files[0].valor != null) {
        let fileUpload = <File>files[0].valor;
        formData.append('file',fileUpload,fileUpload.name);
        arrayValor.push({
          "giredeid": element.giredeid,
          "accionid" : element.accionid,
          "ugelid": element.ugelid,
          "nro": element.valor,
          "vigencia_ini": fech_ini[0].valor,
          "vigencia_fin": fech_fin[0].valor,
          "archivo" : fileUpload.name,
        });
      } else {
        arrayValor.push({
          "giredeid": element.giredeid,
          "accionid" : element.accionid,
          "ugelid": element.ugelid,
          "nro": element.valor,
          "vigencia_ini": fech_ini[0].valor,
          "vigencia_fin": fech_fin[0].valor,
          "archivo" : "",
        });
      }
      
    });

    if(!flag_error) {
      let request : SaveccionesRequest = {
        periodoid : this.cmeta,
        arrayrpta: arrayValor,
      }
      formData.append('arrayval',JSON.stringify(request));
      this.metasFisicasService.saveCogirede(formData).subscribe(result => {
        this.modalService.showModalLoader(false);
        if(result.code === 200) {
          if(result.result != null) {
            if(result.result.codigo === 0) {
              this.toastr.info(result.result.mensaje, 'Error');
            } else {
              this.toastr.success('Se guardo correctamente!', 'Exitoso');
            }
          }
          let event = {
            tab : {textLabel : "cogirede"}
          }
          this.changePlan(event);
        } else {
          if(result.result != null) {
            this.toastr.info(result.result.mensaje, 'Error');
          }
        }
      });
    } else {
      if(arrayError.length !== 0) {
        arrayError.forEach((element:any) => {
          this.toastr.info(element.mensaje, 'Info');
        });
      }
      this.modalService.showModalLoader(false);
    }
  }
  savePgrd() {
    this.modalService.showModalLoader(true);
    let arrayValor : any = [];
    let arrayError : any = [];
    let nro_array : any = [];
    let ini_array : any = [];
    let fin_array : any = [];
    let file_array : any = [];
    let flag_error : boolean = false;
    let cleanTable : boolean = true;
    Object.entries(this.pgrdFormGroup.value).forEach(val=> {
      if(val[1] !== "" && val[1] !== null && val[1] !== "null") {
        if(val[0].indexOf('_nro') !== -1) {
          let id_split =  val[0].split("_");
          let pgrdid = id_split[0];
          let accionid = id_split[1];
          let ugelid = id_split[2];
          nro_array.push({
            ugelid: ugelid.toString(),
            accionid: accionid.toString(),
            pgrdid : pgrdid.toString(),
            valor : val[1]
          });
        }
        if(val[0].indexOf('_ini') !== -1) {
          let id_split =  val[0].split("_");
          let pgrdid = id_split[0];
          let accionid = id_split[1];
          let ugelid = id_split[2];
          let fecha = moment(String(val[1])).format('YYYY-MM-DD');
          ini_array.push({
            ugelid: ugelid.toString(),
            accionid: accionid.toString(),
            pgrdid : pgrdid.toString(),
            valor : fecha
          });
        }
        if(val[0].indexOf('_fin') !== -1) {
          let id_split =  val[0].split("_");
          let pgrdid = id_split[0];
          let accionid = id_split[1];
          let ugelid = id_split[2];
          let fecha = moment(String(val[1])).format('YYYY-MM-DD');
          fin_array.push({
            ugelid: ugelid.toString(),
            accionid: accionid.toString(),
            pgrdid : pgrdid.toString(),
            valor : fecha
          });
        }
        if(val[0].indexOf('_file') !== -1) {
          let id_split =  val[0].split("_");
          let pgrdid = id_split[0];
          let accionid = id_split[1];
          let ugelid = id_split[2];
          if(String(val[1]).indexOf('Uploads/Planes') !== -1) {
            file_array.push({
              ugelid: ugelid.toString(),
              accionid: accionid.toString(),
              pgrdid : pgrdid.toString(),
              valor : null
            });
          } else {
            let file =  this.filePlan.filter((x:any)=>x.ugelid == ugelid);
            if(file.length === 0) {
              flag_error = true;
              const getIndex = this.arrayUgelPgrd.findIndex(obj => {
                return obj.ugelid.toString() === ugelid;
               });
               arrayError.push({
                mensaje : "Falta agregar el documento en la "+this.arrayUgelPgrd[getIndex].ugel,
              });
              return;
            }
            file_array.push({
              ugelid: ugelid.toString(),
              accionid: accionid.toString(),
              pgrdid : pgrdid.toString(),
              valor : file[0].valor
            });
          }
        }
        cleanTable = false;
      }
    });

    if(cleanTable) {
      if(this.lstDeletePgrd.length > 0) {
        this.metasFisicasService.cleanPgrd(this.cmeta).subscribe(result => {
          this.modalService.showModalLoader(false);
          if(result.code === 200){
            this.toastr.success("Se eliminó correctamente", 'Exitoso');
          }
        });
        return;
      } else {
        this.modalService.showModalLoader(false);
      }
    }

    if(flag_error) {
      if(arrayError.length !== 0) {
        arrayError.forEach((element:any) => {
          this.toastr.info(element.mensaje, 'Info');
        });
      }
      this.modalService.showModalLoader(false);
      return;
    }
    
    const formData = new FormData();
    nro_array.forEach((element:any) => {
      let fech_ini =  ini_array.filter((x:any)=>x.pgrdid == element.pgrdid);
      let fech_fin =  fin_array.filter((x:any)=>x.pgrdid == element.pgrdid);
      let files =  file_array.filter((x:any)=>x.ugelid == element.ugelid);
      if(fech_ini.length === 0) {
        flag_error = true;
        const getIndex = this.arrayUgelPgrd.findIndex(obj => {
          return obj.ugelid.toString() === element.ugelid;
         });
         arrayError.push({
          mensaje : "Falta agregar la fecha inicio en la "+this.arrayUgelPgrd[getIndex].ugel,
        });
        return;
      }
      if(fech_fin.length === 0) {
        flag_error = true;
        const getIndex = this.arrayUgelPgrd.findIndex(obj => {
          return obj.ugelid.toString() === element.ugelid;
         });
         arrayError.push({
          mensaje : "Falta agregar la fecha fin en la "+this.arrayUgelPgrd[getIndex].ugel,
        });
        return;
      }
      if(files.length === 0) {
        flag_error = true;
        const getIndex = this.arrayUgelPgrd.findIndex(obj => {
          return obj.ugelid.toString() === element.ugelid;
         });
         arrayError.push({
          mensaje : "Falta agregar el documento en la "+this.arrayUgelPgrd[getIndex].ugel,
        });
        return;
      }
      if(files[0].valor != null) {
        let fileUpload = <File>files[0].valor;
        formData.append('file',fileUpload,fileUpload.name);
        arrayValor.push({
          pgrdid: element.pgrdid,
          accionid : element.accionid,
          ugelid: element.ugelid,
          nro: element.valor,
          vigencia_ini: fech_ini[0].valor,
          vigencia_fin: fech_fin[0].valor,
          archivo : fileUpload.name
        });
      } else {
        arrayValor.push({
          pgrdid: element.pgrdid,
          accionid : element.accionid,
          ugelid: element.ugelid,
          nro: element.valor,
          vigencia_ini: fech_ini[0].valor,
          vigencia_fin: fech_fin[0].valor,
          archivo : ""
        });
      }
      
    });
    if(!flag_error) {
      let request : SaveccionesPgrdRequest = {
        periodoid : this.cmeta,
        arrayrpta: arrayValor,
      }
      formData.append('arrayval',JSON.stringify(request));
      this.metasFisicasService.savePgrd(formData).subscribe(result => {
        this.modalService.showModalLoader(false);
        if(result.code === 200) {
          if(result.result != null) {
            if(result.result.codigo === 0) {
              this.toastr.info(result.result.mensaje, 'Error');  
            } else {
              this.toastr.success('Se guardo correctamente!', 'Exitoso');
            }
          }
          let event = {
            tab : {textLabel : "pgrd"}
          }
          this.changePlan(event);
        } else {
          if(result.result != null) {
            this.toastr.info(result.result.mensaje, 'Error');
          }
        }
      });
    } else {
      if(arrayError.length !== 0) {
        arrayError.forEach((element:any) => {
          this.toastr.info(element.mensaje, 'Info');
        });
      }
      this.modalService.showModalLoader(false);
    }
  }
  savePco() {
    this.modalService.showModalLoader(true);
    let arrayValor : any = [];
    let arrayError : any = [];
    let nro_array : any = [];
    let ini_array : any = [];
    let fin_array : any = [];
    let file_array : any = [];
    let flag_error : boolean = false;
    let cleanTable : boolean = true;
    Object.entries(this.pcoFormGroup.value).forEach(val=> {
      if(val[1] !== "" && val[1] !== null && val[1] !== "null") {
        if(val[0].indexOf('_nro') !== -1) {
          let id_split =  val[0].split("_");
          let pcoid = id_split[0];
          let accionid = id_split[1];
          let ugelid = id_split[2];
          nro_array.push({
            ugelid: ugelid.toString(),
            accionid: accionid.toString(),
            pcoid : pcoid.toString(),
            valor : val[1]
          });
        }
        if(val[0].indexOf('_ini') !== -1) {
          let id_split =  val[0].split("_");
          let pcoid = id_split[0];
          let accionid = id_split[1];
          let ugelid = id_split[2];
          let fecha = moment(String(val[1])).format('YYYY-MM-DD');
          ini_array.push({
            ugelid: ugelid.toString(),
            accionid: accionid.toString(),
            pcoid : pcoid.toString(),
            valor : fecha
          });
        }
        if(val[0].indexOf('_fin') !== -1) {
          let id_split =  val[0].split("_");
          let pcoid = id_split[0];
          let accionid = id_split[1];
          let ugelid = id_split[2];
          let fecha = moment(String(val[1])).format('YYYY-MM-DD');
          fin_array.push({
            ugelid: ugelid.toString(),
            accionid: accionid.toString(),
            pcoid : pcoid.toString(),
            valor : fecha
          });
        }
        if(val[0].indexOf('_file') !== -1) {
          let id_split =  val[0].split("_");
          let pcoid = id_split[0];
          let accionid = id_split[1];
          let ugelid = id_split[2];
          if(String(val[1]).indexOf('Uploads/Planes') !== -1) {
            file_array.push({
              ugelid: ugelid.toString(),
              accionid: accionid.toString(),
              pcoid : pcoid.toString(),
              valor : null
            });
          } else {
            let file =  this.filePlan.filter((x:any)=>x.ugelid == ugelid);
            if(file.length === 0) {
              flag_error = true;
              const getIndex = this.arrayUgelPco.findIndex(obj => {
                return obj.ugelid.toString() === ugelid;
               });
               arrayError.push({
                mensaje : "Falta agregar el documento en la "+this.arrayUgelPco[getIndex].ugel,
              });
              return;
            }
            file_array.push({
              ugelid: ugelid.toString(),
              accionid: accionid.toString(),
              pcoid : pcoid.toString(),
              valor : file[0].valor
            });
          }
        }
        cleanTable = false;
      }
    });

    if(cleanTable) {
      if(this.lstDeletePco.length > 0) {
        this.metasFisicasService.cleanPco(this.cmeta).subscribe(result => {
          this.modalService.showModalLoader(false);
          if(result.code === 200){
            this.toastr.success("Se eliminó correctamente", 'Exitoso');
          }
        });
        return;
      } else {
        this.modalService.showModalLoader(false);
      }
    }

    if(flag_error) {
      if(arrayError.length !== 0) {
        arrayError.forEach((element:any) => {
          this.toastr.info(element.mensaje, 'Info');
        });
      }
      this.modalService.showModalLoader(false);
      return;
    }
    
    const formData = new FormData();
    nro_array.forEach((element:any) => {
      let fech_ini =  ini_array.filter((x:any)=>x.pcoid == element.pcoid);
      let fech_fin =  fin_array.filter((x:any)=>x.pcoid == element.pcoid);
      let files =  file_array.filter((x:any)=>x.pcoid == element.pcoid);
      if(fech_ini.length === 0) {
        flag_error = true;
        const getIndex = this.arrayUgelPco.findIndex(obj => {
          return obj.ugelid.toString() === element.ugelid;
         });
         arrayError.push({
          mensaje : "Falta agregar la fecha inicio en la "+this.arrayUgelPco[getIndex].ugel,
        });
        return;
      }
      if(fech_fin.length === 0) {
        flag_error = true;
        const getIndex = this.arrayUgelPco.findIndex(obj => {
          return obj.ugelid.toString() === element.ugelid;
         });
         arrayError.push({
          mensaje : "Falta agregar la fecha fin en la "+this.arrayUgelPco[getIndex].ugel,
        });
        return;
      }
      if(files.length === 0) {
        flag_error = true;
        const getIndex = this.arrayUgelPco.findIndex(obj => {
          return obj.ugelid.toString() === element.ugelid;
         });
         arrayError.push({
          mensaje : "Falta agregar el documento en la "+this.arrayUgelPco[getIndex].ugel,
        });
        return;
      }

      if(files[0].valor != null) {
        let fileUpload = <File>files[0].valor;
        formData.append('file',fileUpload,fileUpload.name);
        arrayValor.push({
          pcoid: element.pcoid,
          accionid : element.accionid,
          ugelid: element.ugelid,
          nro: element.valor,
          vigencia_ini: fech_ini[0].valor,
          vigencia_fin: fech_fin[0].valor,
          archivo : fileUpload.name
        });
      } else {
        arrayValor.push({
          pcoid: element.pcoid,
          accionid : element.accionid,
          ugelid: element.ugelid,
          nro: element.valor,
          vigencia_ini: fech_ini[0].valor,
          vigencia_fin: fech_fin[0].valor,
          archivo : ""
        });
      }
    });
    if(!flag_error) {
      let request : SaveccionesPcoRequest = {
        periodoid : this.cmeta,
        arrayrpta: arrayValor,
      }
      formData.append('arrayval',JSON.stringify(request));
      this.metasFisicasService.savePco(formData).subscribe(result => {
        this.modalService.showModalLoader(false);
        if(result.code === 200) {
          if(result.result != null) {
            if(result.result.codigo === 0) {
              this.toastr.info(result.result.mensaje, 'Error');
            } else {
              this.toastr.success('Se guardo correctamente!', 'Exitoso');
            }
          }
          let event = {
            tab : {textLabel : "pco"}
          }
          this.changePlan(event);
        } else {
          if(result.result != null) {
            this.toastr.info(result.result.mensaje, 'Error');
          }
        }
      });
    } else {
      if(arrayError.length !== 0) {
        arrayError.forEach((element:any) => {
          this.toastr.info(element.mensaje, 'Info');
        });
      }
      this.modalService.showModalLoader(false);
    }
  }
  
  savePC() {
    this.modalService.showModalLoader(true);
    let arrayValor : any = [];
    let arrayError : any = [];
    let nro_array : any = [];
    let ini_array : any = [];
    let fin_array : any = [];
    let file_array : any = [];
    let flag_error : boolean = false;
    Object.entries(this.pcFormGroup.value).forEach(val=> {
      if(val[1] !== "" && val[1] !== null && val[1] !== "null" && val[1] !== undefined) {
        if(val[0].indexOf('_nro') !== -1) {
          let id_split =  val[0].split("_");
          let metasaccionpcid = id_split[0];
          let accionid = id_split[1];
          let peligroid = id_split[2];
          let ugelid = id_split[3];
          nro_array.push({
            ugelid: ugelid.toString(),
            metasaccionid: accionid.toString(),
            metasaccionpcid : metasaccionpcid.toString(),
            cpeligro : peligroid.toString(),
            valor : val[1]
          });
        }
        if(val[0].indexOf('_ini') !== -1) {
          let id_split =  val[0].split("_");
          let metasaccionpcid = id_split[0];
          let accionid = id_split[1];
          let peligroid = id_split[2];
          let ugelid = id_split[3];
          let fecha = moment(String(val[1])).format('YYYY-MM-DD');
          ini_array.push({
            ugelid: ugelid.toString(),
            metasaccionid: accionid.toString(),
            metasaccionpcid : metasaccionpcid.toString(),
            cpeligro : peligroid.toString(),
            valor : fecha
          });
        }
        if(val[0].indexOf('_fin') !== -1) {
          let id_split =  val[0].split("_");
          let metasaccionpcid = id_split[0];
          let accionid = id_split[1];
          let peligroid = id_split[2];
          let ugelid = id_split[3];
          let fecha = moment(String(val[1])).format('YYYY-MM-DD');
          fin_array.push({
            ugelid: ugelid.toString(),
            metasaccionid: accionid.toString(),
            metasaccionpcid : metasaccionpcid.toString(),
            cpeligro : peligroid.toString(),
            valor : fecha
          });
        }
        if(val[0].indexOf('_file') !== -1) {
          let id_split =  val[0].split("_");
          let metasaccionpcid = id_split[0];
          let accionid = id_split[1];
          let peligroid = id_split[2];
          let ugelid = id_split[3];
          if(String(val[1]).indexOf('Uploads/Planes') !== -1) {
            file_array.push({
              ugelid: ugelid.toString(),
              metasaccionid: accionid.toString(),
              metasaccionpcid : metasaccionpcid.toString(),
              cpeligro : peligroid.toString(),
              valor : null
            });
          } else {
            let file =  this.filePlan.filter((x:any)=>x.ugelid == ugelid && x.cpeligro == peligroid);
            if(file.length === 0) {
              flag_error = true;
              const getIndex = this.arrayUgelPc.findIndex(obj => {
                return obj.ugelid.toString() === ugelid;
               });
               arrayError.push({
                mensaje : "Falta agregar el documento en la "+this.arrayUgelPc[getIndex].ugel + " para el peligro "+ this.arrayUgelPc[getIndex].peligro,
              });
              return;
            }
            file_array.push({
              ugelid: ugelid.toString(),
              metasaccionid: accionid.toString(),
              metasaccionpcid : metasaccionpcid.toString(),
              cpeligro : peligroid.toString(),
              valor : file[0].valor
            });
          }
        }
      } else {
        if(val[0].indexOf('_nro') !== -1) {
          let id_split =  val[0].split("_");
          let metasaccionpcid = id_split[0];
          let accionid = id_split[1];
          let peligroid = id_split[2];
          let ugelid = id_split[3];
          nro_array.push({
            ugelid: ugelid.toString(),
            metasaccionid: accionid.toString(),
            metasaccionpcid : metasaccionpcid.toString(),
            cpeligro : peligroid.toString(),
            valor : null
          });
        }
        if(val[0].indexOf('_ini') !== -1) {
          let id_split =  val[0].split("_");
          let metasaccionpcid = id_split[0];
          let accionid = id_split[1];
          let peligroid = id_split[2];
          let ugelid = id_split[3];
          ini_array.push({
            ugelid: ugelid.toString(),
            metasaccionid: accionid.toString(),
            metasaccionpcid : metasaccionpcid.toString(),
            cpeligro : peligroid.toString(),
            valor : null
          });
        }
        if(val[0].indexOf('_fin') !== -1) {
          let id_split =  val[0].split("_");
          let metasaccionpcid = id_split[0];
          let accionid = id_split[1];
          let peligroid = id_split[2];
          let ugelid = id_split[3];
          fin_array.push({
            ugelid: ugelid.toString(),
            metasaccionid: accionid.toString(),
            metasaccionpcid : metasaccionpcid.toString(),
            cpeligro : peligroid.toString(),
            valor : null
          });
        }
        if(val[0].indexOf('_file') !== -1) {
          let id_split =  val[0].split("_");
          let metasaccionpcid = id_split[0];
          let accionid = id_split[1];
          let peligroid = id_split[2];
          let ugelid = id_split[3];
          file_array.push({
            ugelid: ugelid.toString(),
            metasaccionid: accionid.toString(),
            metasaccionpcid : metasaccionpcid.toString(),
            cpeligro : peligroid.toString(),
            valor : null
          });
        }
      }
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

    const formData = new FormData();
    nro_array.forEach((element:any) => {
      let fech_ini =  ini_array.filter((x:any)=>x.ugelid == element.ugelid && x.cpeligro == element.cpeligro && x.valor === null);
      let fech_fin =  fin_array.filter((x:any)=>x.ugelid == element.ugelid && x.cpeligro == element.cpeligro && x.valor === null);
      let files =  file_array.filter((x:any)=>x.ugelid == element.ugelid && x.cpeligro == element.cpeligro && x.valor === null);
      let fileName ="";
      if( fech_ini.length > 0 && fech_fin.length > 0 && files.length > 0 && element.valor === null) {
        arrayValor.push({
          metasaccionpcid: element.metasaccionpcid,
          metasaccionid : element.metasaccionid,
          ugelid: element.ugelid,
          dreid: 0,
          nro: "",
          vigencia_ini: "",
          vigencia_fin: "",
          cpeligro : element.cpeligro,
          archivo : "",
        });
      } else {
        let fech_ini =  ini_array.filter((x:any)=>x.ugelid == element.ugelid && x.cpeligro == element.cpeligro && x.valor !== null);
        let fech_fin =  fin_array.filter((x:any)=>x.ugelid == element.ugelid && x.cpeligro == element.cpeligro && x.valor !== null);
        let files =  file_array.filter((x:any)=>x.ugelid == element.ugelid && x.cpeligro == element.cpeligro);
        if(element.valor === null) {
          flag_error = true;
          const getIndex = this.arrayUgelPc.findIndex(obj => {
            return obj.ugelid.toString() === element.ugelid;
           });
           arrayError.push({
            mensaje : "Falta agregar el RD en la "+this.arrayUgelPc[getIndex].ugel+ " para el peligro "+ this.arrayUgelPc[getIndex].peligro,
          });
          return;
        }
        if(fech_ini.length === 0) {
          flag_error = true;
          const getIndex = this.arrayUgelPc.findIndex(obj => {
            return obj.ugelid.toString() === element.ugelid;
           });
           arrayError.push({
            mensaje : "Falta agregar la fecha inicio en la "+this.arrayUgelPc[getIndex].ugel+ " para el peligro "+ this.arrayUgelPc[getIndex].peligro,
          });
          return;
        }
        if(fech_fin.length === 0) {
          flag_error = true;
          const getIndex = this.arrayUgelPc.findIndex(obj => {
            return obj.ugelid.toString() === element.ugelid;
           });
           arrayError.push({
            mensaje : "Falta agregar la fecha fin en la "+this.arrayUgelPc[getIndex].ugel+ " para el peligro "+ this.arrayUgelPc[getIndex].peligro,
          });
          return;
        }
        if(files.length === 0) {
          flag_error = true;
          const getIndex = this.arrayUgelPc.findIndex(obj => {
            return obj.ugelid.toString() === element.ugelid;
           });
           arrayError.push({
            mensaje : "Falta agregar el documento en la "+this.arrayUgelPc[getIndex].ugel+ " para el peligro "+ this.arrayUgelPc[getIndex].peligro,
          });
          return;
        }
        if(files[0].valor != null) {
          let fileUpload = <File>files[0].valor;
          fileName = fileUpload.name;
          formData.append('file',fileUpload,fileUpload.name);
          arrayValor.push({
            metasaccionpcid: element.metasaccionpcid,
            metasaccionid : element.metasaccionid,
            ugelid: element.ugelid,
            dreid: 0,
            nro: element.valor,
            vigencia_ini: fech_ini[0].valor,
            vigencia_fin: fech_fin[0].valor,
            cpeligro : element.cpeligro,
            archivo : fileName,
          });
        } else {
          arrayValor.push({
            metasaccionpcid: element.metasaccionpcid,
            metasaccionid : element.metasaccionid,
            ugelid: element.ugelid,
            dreid: 0,
            nro: element.valor,
            vigencia_ini: fech_ini[0].valor,
            vigencia_fin: fech_fin[0].valor,
            cpeligro : element.cpeligro,
            archivo : "",
          });
        }
        
      }

      
    });
    if(!flag_error) {
      let request : SaveAccionesPcRequest = {
        periodoid : this.cmeta,
        arrayrpta: arrayValor,
      }
      formData.append('arrayval',JSON.stringify(request));
      this.metasFisicasService.savePc(formData).subscribe(result => {
        this.modalService.showModalLoader(false);
        if(result.code === 200) {
          if(result.result.codigo === 0) {
            this.toastr.info(result.result.mensaje, 'Error');
          } else {
            this.toastr.success('Se guardo correctamente!', 'Exitoso');
          }
          let event = {
            tab : {textLabel : "pc"}
          }
          this.changePlan(event);
        } else {
          if(result.result != null) {
            this.toastr.info(result.result.mensaje, 'Error');
          }
        }
      });
    }else {
      if(arrayError.length !== 0) {
        arrayError.forEach((element:any) => {
          this.toastr.info(element.mensaje, 'Info');
        });
      }
      this.modalService.showModalLoader(false);
    }
  }
  savePie() {
    this.modalService.showModalLoader(true);
    let arrayValor : any = [];
    let arrayError : any = [];
    let arrayprogramado : any = [];
    let arrayejecutado : any = [];
    let flag_error : boolean = false;
    Object.entries(this.pieFormGroup.value).forEach(val=> {
      if(val[1] !== "" && val[1] !== null && val[1] !== 0) {
        if(val[0].indexOf('_programado') !== -1) {
          let id_split =  val[0].split("_");
          let metasplanieid = id_split[0];
          let accionid = id_split[1];
          let ugelid = id_split[2];
          arrayprogramado.push({
            ugelid: ugelid.toString(),
            accionid: accionid.toString(),
            metasplanieid : metasplanieid.toString(),
            valor : val[1]
          });
        }
        if(val[0].indexOf('_ejecutado') !== -1) {
          let id_split =  val[0].split("_");
          let metasplanieid = id_split[0];
          let accionid = id_split[1];
          let ugelid = id_split[2];
          arrayejecutado.push({
            ugelid: ugelid.toString(),
            accionid: accionid.toString(),
            metasplanieid : metasplanieid.toString(),
            valor : val[1]
          });
        }
      }
    });

    arrayprogramado.forEach((element:any) => {
      let ejectuado =  arrayejecutado.filter((x:any)=>x.ugelid == element.ugelid);
      if(ejectuado.length === 0) {
        arrayValor.push({
          "metasplanieid": element.metasplanieid,
          "accionid" : element.accionid,
          "ugelid": element.ugelid,
          "programado": element.valor,
          "ejecutado": 0,
        });
      } else {
        arrayValor.push({
          "metasplanieid": element.metasplanieid,
          "accionid" : element.accionid,
          "ugelid": element.ugelid,
          "programado": element.valor,
          "ejecutado": ejectuado[0].valor,
        });
      }
      
    });
    if(!flag_error) {
      let request : SaveccionesRequest = {
        periodoid : this.cmeta,
        arrayrpta: arrayValor,
      }
      this.metasFisicasService.savePlanIE(request).subscribe(result => {
        this.modalService.showModalLoader(false);
        if(result.code === 200) {
          if(result.result != null) {
            if(result.result.codigo === 0) {
              this.toastr.info(result.result.mensaje, 'Error');
            } else {
              this.toastr.success('Se guardo correctamente!', 'Exitoso');
            }
          }
          let event = {
            tab : {textLabel : "pie"}
          }
          this.changePlan(event);
        } else {
          if(result.result != null) {
            this.toastr.info(result.result.mensaje, 'Error');
          }
        }
      });
    } else {
      if(arrayError.length !== 0) {
        arrayError.forEach((element:any) => {
          this.toastr.info(element.mensaje, 'Info');
        });
      }
      this.modalService.showModalLoader(false);
    }

  }

  formgroupcogirede(result: ListUgelCogirede[]) {
    let group :  { [key: string]: any } ={};
    result.forEach(x=> {
      let cname_nro = x.metasaccioncogiredeid.toString()+"_"+x.metasaccionid.toString()+"_"+x.ugelid.toString()+"_nro";
      let cname_ini = x.metasaccioncogiredeid.toString()+"_"+x.metasaccionid.toString()+"_"+x.ugelid.toString()+"_ini";
      let cname_fin = x.metasaccioncogiredeid.toString()+"_"+x.metasaccionid.toString()+"_"+x.ugelid.toString()+"_fin";
      let cname_file = x.metasaccioncogiredeid.toString()+"_"+x.metasaccionid.toString()+"_"+x.ugelid.toString()+"_file";
      group[cname_nro]= new FormControl({value:x.nro_resolucion,disabled:false});
      group[cname_ini] = new FormControl({value:x.vigencia_inicio,disabled:false});
      group[cname_fin]= new FormControl({value:x.vigencia_fin,disabled:false});
      group[cname_file]= new FormControl({value:x.archivo,disabled:false});
    });
    this.cogiredeFormGroup = new FormGroup(group);
    this.loading = false;
  }

  formgrouppgrd(result: ListUgelPgrd[]) {
    let group : any ={};
    result.forEach(x=>{
      group[x.metasaccionpgrdid.toString()+"_"+x.metasaccionid+"_"+x.ugelid.toString()+"_ini"] = new FormControl({value:x.vigencia_inicio,disabled:false});
      group[x.metasaccionpgrdid.toString()+"_"+x.metasaccionid+"_"+x.ugelid.toString()+"_fin"]= new FormControl({value:x.vigencia_fin,disabled:false});
      group[x.metasaccionpgrdid.toString()+"_"+x.metasaccionid+"_"+x.ugelid.toString()+"_nro"]= new FormControl({value:x.nro_resolucion,disabled:false}, [Validators.pattern("^[0-9]*$")]);
      group[x.metasaccionpgrdid.toString()+"_"+x.metasaccionid+"_"+x.ugelid.toString()+"_file"]= new FormControl({value:x.archivo,disabled:false});
    });
    this.pgrdFormGroup = new FormGroup(group);
    this.loading = false;
  }

  formgrouppco(result: ListUgelPco[]) {
    let group : any ={};
    result.forEach(x=>{
      group[x.metasaccionpcoid.toString()+"_"+x.metasaccionid+"_"+x.ugelid.toString()+"_ini"] = new FormControl({value:x.vigencia_inicio,disabled:false});
      group[x.metasaccionpcoid.toString()+"_"+x.metasaccionid+"_"+x.ugelid.toString()+"_fin"]= new FormControl({value:x.vigencia_fin,disabled:false});
      group[x.metasaccionpcoid.toString()+"_"+x.metasaccionid+"_"+x.ugelid.toString()+"_nro"]= new FormControl({value:x.nro_resolucion,disabled:false}, [Validators.pattern("^[0-9]*$")]);
      group[x.metasaccionpcoid.toString()+"_"+x.metasaccionid+"_"+x.ugelid.toString()+"_file"]= new FormControl({value:x.archivo,disabled:false});
    });
    this.pcoFormGroup = new FormGroup(group);
    this.loading = false;
  }

  formgrouppc(result: ListUgelPc[]) {
    let group : any ={};
    result.forEach(x=>{
      group[x.metasaccionpcid.toString()+"_"+x.metasaccionid.toString()+"_"+x.cpeligro.toString()+"_"+x.ugelid.toString()+"_ini"] = new FormControl({value:x.vigencia_inicio,disabled:false});
      group[x.metasaccionpcid.toString()+"_"+x.metasaccionid.toString()+"_"+x.cpeligro.toString()+"_"+x.ugelid.toString()+"_fin"]= new FormControl({value:x.vigencia_fin,disabled:false});
      group[x.metasaccionpcid.toString()+"_"+x.metasaccionid.toString()+"_"+x.cpeligro.toString()+"_"+x.ugelid.toString()+"_nro"]= new FormControl({value:x.nro_resolucion,disabled:false}, [Validators.pattern("^[0-9]*$")]);
      group[x.metasaccionpcid.toString()+"_"+x.metasaccionid.toString()+"_"+x.cpeligro.toString()+"_"+x.ugelid.toString()+"_file"]= new FormControl({value:x.archivo,disabled:false});
    });
    this.pcFormGroup = new FormGroup(group);
    this.loading = false;
  }

  formgroupie(result: ListUgelPIE[]) {
    let group : any ={};
    result.forEach(x=>{
      group[x.metasplanieid.toString()+"_"+x.metasaccionid+"_"+x.ugelid.toString()+"_programado"]= new FormControl({value:x.programado,disabled:false},[Validators.pattern("^[0-9]*$")]);
      group[x.metasplanieid.toString()+"_"+x.metasaccionid+"_"+x.ugelid.toString()+"_ejecutado"]= new FormControl({value:x.ejecutado,disabled:false}, [Validators.pattern("^[0-9]*$")]);
    });
    this.pieFormGroup = new FormGroup(group);
  }

  addPeligro() {
    if(this.arrayPeligros.find(x=>x.codigo == this.selectedPeligro && x.estado == 0) != undefined) {
      this.toastr.info("El peligro ya se encuentra agregado", 'Info');
      return;
    }
    this.listUgelPorUsuario.forEach(x=> {
      this.arrayUgelPc.push({
        metasaccionpcid : 0,
        metasaccionid : 0,
        ugelid : x.codigo,
        dreid : 0,
        ugel : x.descripcion.toUpperCase(),
        programado : 1,
        nro_resolucion : "",
        vigencia_inicio : undefined,
        vigencia_fin : undefined,
        archivo : "",
        cpeligro : this.selectedPeligro,
        peligro : this.selectedTextPeligro.toUpperCase()
      });
    });
    const getIndex = this.arrayPeligros.findIndex(obj => {
      return obj.codigo === this.selectedPeligro;
     });
     if (getIndex > -1) {
      this.arrayPeligros[getIndex].estado = 0;
     }
    this.formgrouppc(this.arrayUgelPc);
  }

  selectPeligroChange(event : any) {
    this.selectedTextPeligro = event.source.triggerValue
  }


  sanitize(url:string) {
    if(url!=""){
      return this.sanitizer.bypassSecurityTrustResourceUrl(url);
    } else {
      return url;
    }
  }

  onFileSelectedCogirede(event: any, metasaccioncogiredeid: string, metasaccionid: string, ugelid: string) {
    if(event.target.files.length > 0) {
      let file = event.target.files[0] ?? null;
      if(file.type === "application/pdf") {
        this.filePlan.push({
          ugelid: ugelid,
          accionid: metasaccionid,
          giredeid : metasaccioncogiredeid,
          valor : file
        });
        const getIndex = this.arrayUgelCogirede.findIndex(obj => {
          return obj.ugelid.toString() === ugelid;
         });
        let fileUpload = <File>file;
        this.arrayUgelCogirede[getIndex].archivo = fileUpload.name;
        let keyValue = metasaccioncogiredeid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_file'
        this.cogiredeFormGroup.controls[keyValue].setValue(fileUpload.name);
      } else {
        this.toastr.info("Solo se admite archivos PDF", 'Info');
      }
    }
  }

  deleteFileCogirede(ugelid : number, metasaccioncogiredeid : number, metasaccionid : number) {
    const getIndex = this.arrayUgelCogirede.findIndex(obj => {
      return obj.ugelid === ugelid;
     });
    this.arrayUgelCogirede[getIndex].archivo = "";
    this.arrayUgelCogirede[getIndex].vigencia_inicio = new Date("");
    this.arrayUgelCogirede[getIndex].vigencia_fin = new Date("");
    this.arrayUgelCogirede[getIndex].nro_resolucion = "";
    const getIndexFile = this.filePlan.findIndex(obj => {
      return obj.ugelid.toString() === ugelid.toString();
     });
     if (getIndexFile > -1) {
      this.filePlan.splice(getIndexFile, 1);
     }
     let keyValue = metasaccioncogiredeid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_file'
     let keyValueini = metasaccioncogiredeid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_ini'
     let keyValuefin = metasaccioncogiredeid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_fin'
     let keyValuenro = metasaccioncogiredeid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_nro'
     this.cogiredeFormGroup.controls[keyValue].setValue("");
     this.cogiredeFormGroup.controls[keyValueini].setValue("");
     this.cogiredeFormGroup.controls[keyValuefin].setValue("");
     this.cogiredeFormGroup.controls[keyValuenro].setValue("");
     if(metasaccioncogiredeid !== 0) {
      this.lstDeleteCogirede.push(metasaccioncogiredeid);
     }
  }

  onFileSelectedPgrd(event: any, metasaccionpgrdid: string, metasaccionid: string, ugelid: string) {
    if(event.target.files.length > 0) {
      let file = event.target.files[0] ?? null;
      if(file.type === "application/pdf") {
        this.filePlan.push({
          ugelid: ugelid,
          accionid: metasaccionid,
          giredeid : metasaccionpgrdid,
          valor : file
        });
        const getIndex = this.arrayUgelPgrd.findIndex(obj => {
          return obj.ugelid.toString() === ugelid;
         });
         let fileUpload = <File>file;
        this.arrayUgelPgrd[getIndex].archivo = fileUpload.name;
        let keyValue = metasaccionpgrdid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_file'
        this.pgrdFormGroup.controls[keyValue].setValue(fileUpload.name);
      } else {
        this.toastr.info("Solo se admite archivos PDF", 'Info');
      }
    }
  }

  deleteFilePgrd(ugelid : number,metasaccionpgrdid : number, metasaccionid : number) {
    const getIndex = this.arrayUgelPgrd.findIndex(obj => {
      return obj.ugelid === ugelid;
     });
    this.arrayUgelPgrd[getIndex].archivo = "";
    this.arrayUgelPgrd[getIndex].vigencia_inicio = new Date("");
    this.arrayUgelPgrd[getIndex].vigencia_fin = new Date("");
    this.arrayUgelPgrd[getIndex].nro_resolucion = "";
    const getIndexFile = this.filePlan.findIndex(obj => {
      return obj.ugelid.toString() === ugelid.toString();
     });
     if (getIndexFile > -1) {
      this.filePlan.splice(getIndexFile, 1);
     }
     let keyValue = metasaccionpgrdid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_file'
     let keyValueini = metasaccionpgrdid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_ini'
     let keyValuefin = metasaccionpgrdid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_fin'
     let keyValuenro = metasaccionpgrdid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_nro'
     this.pgrdFormGroup.controls[keyValue].setValue("");
     this.pgrdFormGroup.controls[keyValueini].setValue("");
     this.pgrdFormGroup.controls[keyValuefin].setValue("");
     this.pgrdFormGroup.controls[keyValuenro].setValue("");
     if(metasaccionpgrdid !== 0) {
      this.lstDeletePgrd.push(metasaccionpgrdid);
     }
  }

  onFileSelectedPc(event: any, metasaccionpcid: string, metasaccionid: string, ugelid: string, peligroid : number) {
    if(event.target.files.length > 0) {
      let file = event.target.files[0] ?? null;
      if(file.type === "application/pdf") {
        this.filePlan.push({
          ugelid: ugelid,
          accionid: metasaccionid,
          giredeid : metasaccionpcid,
          cpeligro : peligroid,
          valor : file
        });
        const getIndex = this.arrayUgelPc.findIndex(obj => {
          return obj.ugelid.toString() === ugelid && obj.cpeligro === peligroid;
         });
         let fileUpload = <File>file;
        this.arrayUgelPc[getIndex].archivo = fileUpload.name;
        let keyValue = metasaccionpcid.toString()+'_'+metasaccionid.toString()+'_'+peligroid.toString()+'_'+ugelid.toString()+'_file'
        this.pcFormGroup.controls[keyValue].setValue(fileUpload.name);
      } else {
        this.toastr.info("Solo se admite archivos PDF", 'Info');
      }
    }
  }

  deleteFilePc(ugelid : number, metasaccionpcid : number, metasaccionid : number, cpeligro : number) {
    const getIndex = this.arrayUgelPc.findIndex(obj => {
      return obj.ugelid === ugelid && obj.cpeligro === cpeligro;
     });
    this.arrayUgelPc[getIndex].archivo = "";
    this.arrayUgelPc[getIndex].vigencia_inicio = new Date("");
    this.arrayUgelPc[getIndex].vigencia_fin = new Date("");
    this.arrayUgelPc[getIndex].nro_resolucion = "";
    const getIndexFile = this.filePlan.findIndex(obj => {
      return obj.ugelid.toString() === ugelid.toString();
     });
     if (getIndexFile > -1) {
      this.filePlan.splice(getIndexFile, 1);
     }
     let keyValue = metasaccionpcid.toString()+'_'+metasaccionid.toString()+'_'+cpeligro.toString()+'_'+ugelid.toString()+'_file'
     let keyValueini = metasaccionpcid.toString()+'_'+metasaccionid.toString()+'_'+cpeligro.toString()+'_'+ugelid.toString()+'_ini'
     let keyValuefin = metasaccionpcid.toString()+'_'+metasaccionid.toString()+'_'+cpeligro.toString()+'_'+ugelid.toString()+'_fin'
     let keyValuenro = metasaccionpcid.toString()+'_'+metasaccionid.toString()+'_'+cpeligro.toString()+'_'+ugelid.toString()+'_nro'
     this.pcFormGroup.controls[keyValue].setValue("");
     this.pcFormGroup.controls[keyValueini].setValue("");
     this.pcFormGroup.controls[keyValuefin].setValue("");
     this.pcFormGroup.controls[keyValuenro].setValue("");
     if(metasaccionpcid !== 0) {
      this.lstDeletePc.push(metasaccionpcid);
     }
  }

  onFileSelectedPco(event: any, metasaccionpcoid: string, metasaccionid: string, ugelid: string) {
    if(event.target.files.length > 0) {
      let file = event.target.files[0] ?? null;
      if(file.type === "application/pdf") {
        this.filePlan.push({
          ugelid: ugelid,
          accionid: metasaccionid,
          giredeid : metasaccionpcoid,
          valor : file
        });
        const getIndex = this.arrayUgelPco.findIndex(obj => {
          return obj.ugelid.toString() === ugelid;
         });
         let fileUpload = <File>file;
        this.arrayUgelPco[getIndex].archivo = fileUpload.name;
        let keyValue = metasaccionpcoid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_file'
        this.pcoFormGroup.controls[keyValue].setValue(fileUpload.name);
      } else {
        this.toastr.info("Solo se admite archivos PDF", 'Info');
      }
    }
  }

  deleteFilePco(ugelid : number , metasaccionpcoid : number, metasaccionid : number) {
    const getIndex = this.arrayUgelPco.findIndex(obj => {
      return obj.ugelid === ugelid;
     });
    this.arrayUgelPco[getIndex].archivo = "";
    this.arrayUgelPco[getIndex].vigencia_inicio = new Date("");
    this.arrayUgelPco[getIndex].vigencia_fin = new Date("");
    this.arrayUgelPco[getIndex].nro_resolucion = "";
    const getIndexFile = this.filePlan.findIndex(obj => {
      return obj.ugelid.toString() === ugelid.toString();
     });
     if (getIndexFile > -1) {
      this.filePlan.splice(getIndexFile, 1);
     }
     let keyValue = metasaccionpcoid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_file';
     let keyValueini = metasaccionpcoid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_ini';
     let keyValuefin = metasaccionpcoid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_fin';
     let keyValuenro = metasaccionpcoid.toString()+'_'+metasaccionid.toString()+'_'+ugelid.toString()+'_nro';
     this.pcoFormGroup.controls[keyValue].setValue("");
     this.pcoFormGroup.controls[keyValueini].setValue("");
     this.pcoFormGroup.controls[keyValuefin].setValue("");
     this.pcoFormGroup.controls[keyValuenro].setValue("");
     if(metasaccionpcoid !== 0) {
      this.lstDeletePco.push(metasaccionpcoid);
     }
  }

  backForm(){
    this.location.back();
  }

}
