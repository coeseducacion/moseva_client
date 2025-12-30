import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute } from '@angular/router';
import * as moment from 'moment';
import { ToastrService } from 'ngx-toastr';
import { MonitoreoAdapter } from 'src/app/adapters/monitoreo/monitoreo.adapter';
import { ListSaveDocumentRequest } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/documentacion/request/list-save-documentos.request';
import { GetDocumentosListResponse } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/documentacion/response/get_documentos_list.response';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { forkJoin } from 'rxjs';
import { AppConstants } from 'src/app/shared/app.constants';

@Component({
  selector: 'app-documentacion',
  templateUrl: './documentacion.component.html',
  styleUrls: ['./documentacion.component.css']
})
export class DocumentacionComponent implements OnInit {
  loading = true;
  fichaId: Number;
  formularioId: Number;
  cformulario:number;
  listDirectores : any;
  documentGroup : any;
  edicion : boolean;
  arrayPeligros : any[] = [];
  dataSource: MatTableDataSource<any>;
  displayedColumns: string[] = ['numero', 
    'codlocal',
    'nivel',
    'dni',
    'director',
    'pgrd_si',
    'pgrd_no',
    'nro_rd',
    'anio_pgrd',
    'si_accion_contingencia',
    'no_accion_contingencia',
    'si_plano',
    'no_plano',
    'si_croquis',
    'no_croquis'];
    url_plan : string;
    url_rd : string;
    url_accion : string;
    url_plano : string;
    url_croquis : string;

  constructor(private route: ActivatedRoute,
    private parametroService : ParametroService,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private monitoreoService : MonitoreoService,
    private monitorAdapter: MonitoreoAdapter,
    public modalService : ModalService,
    private toastr: ToastrService,
    private location: Location) {
    this.cformulario = 0;
    this.fichaId = 0;
    this.formularioId = 0;
    this.listDirectores = [];
    this.edicion = false;
    this.url_plan = "";
    this.url_rd = "";
    this.url_accion = "";
    this.url_plano = "";
    this.url_croquis = "";
    this.dataSource = new MatTableDataSource<any>();
  }

  ngOnInit(): void {
    let fichaId:number = 0;
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['fichaId']);
      fichaId = Number(formularioParms);
      this.fichaId = fichaId;
      
    });
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.cargarData(fichaId);
  }

  cargarData(fichaId: number) {
    const authuser = this.monitoreoService.getSession();
    let cperfil = 0;
    if(authuser != null) {
      cperfil = authuser.cperfil;
    }
    let source = [this.monitoreoService.listDirectoresPgrd(fichaId),
      this.parametroService.listUrlOneDrive(cperfil)
    ];
    forkJoin(source).subscribe(result => {
      this.loading = false;
      this.modalService.showModalLoader(false);
      this.listDirectores = result[0];
      this.dataSource = this.monitorAdapter.GetDirectoresFicha(result[0]);
      this.formGroupDocument(result[0]);
      this.destinationLink(result[1]);
    }, error => {
      this.loading = false;
      this.modalService.showModalLoader(false);
    });
  }

  destinationLink(data : any) {
    let plan = data.arrayrpta.find((x:any)=>x.tipo_archivo === AppConstants.TipoArchivoIe.plan);
    let rd = data.arrayrpta.find((x:any)=>x.tipo_archivo === AppConstants.TipoArchivoIe.rd);
    let accion = data.arrayrpta.find((x:any)=>x.tipo_archivo === AppConstants.TipoArchivoIe.accion);
    let plano = data.arrayrpta.find((x:any)=>x.tipo_archivo === AppConstants.TipoArchivoIe.plano);
    let croquis = data.arrayrpta.find((x:any)=>x.tipo_archivo === AppConstants.TipoArchivoIe.croquis);
    this.url_plan = plan.url === "" ? "." : plan.url;
    this.url_rd = rd.url === "" ? "." : rd.url;
    this.url_accion = accion.url === "" ? "." : accion.url;
    this.url_plano = plano.url === "" ? "." : plano.url;
    this.url_croquis = croquis.url === "" ? "." : croquis.url;
  }

  formGroupDocument(result : GetDocumentosListResponse[]) {
    let group : any ={};
    result.forEach((element) => {
      let key : string = element.dni_director+"-"+element.codlocal;
      group[key+'_codlocal'] = new FormControl(element.codlocal);
      group[key+'_codmodular'] = new FormControl(element.codmodular);
      group[key+'_dni'] = new FormControl(element.dni_director);
      group[key+'_director'] = new FormControl(element.director);
      group[key+'_pgrd'] = new FormControl(element.tienepgrd);
      if(element.pgrdnumerord.length == 0) {
        group[key+'_rdpgrd'] = new FormControl('');
      } else {
        group[key+'_rdpgrd'] = new FormControl(element.pgrdnumerord);
      }
      let fecha : Date = new Date(element.pgrdaniovigencia+" 01:00");
      group[key+'_fechapgrd'] = new FormControl(fecha);
      group[key+'_accion'] = new FormControl(element.pgrdaccion);
      group[key+'_plano'] = new FormControl(element.tieneplano);
      group[key+'_croquis'] = new FormControl(element.tienecroquis);
    });
    this.documentGroup = new FormGroup(group);
  }

  opcionpgrd(dni : string, codlocal : string, value : boolean) {
    let index = this.listDirectores.findIndex((f:any) => f.dni_director === dni && f.codlocal == codlocal);
    if(index !== -1){
      this.listDirectores[index].tienepgrd = value;
    }
    let pgrd = dni+"-"+codlocal+"_pgrd";
    let numpgrd = dni+"-"+codlocal+"_rdpgrd";
    let accionpgrd = dni+"-"+codlocal+"_accion";
    let fechapgrd = dni+"-"+codlocal+"_fechapgrd";
    if(value) {
      this.documentGroup.get(numpgrd).setValidators([Validators.required]);
      this.documentGroup.get(numpgrd).enable();
      this.documentGroup.get(numpgrd).updateValueAndValidity();
      this.documentGroup.get(accionpgrd).setValidators([Validators.required]);
      this.documentGroup.get(accionpgrd).enable();
      this.documentGroup.get(accionpgrd).updateValueAndValidity();
      this.documentGroup.get(fechapgrd).setValidators([Validators.required]);
      this.documentGroup.get(fechapgrd).enable();
      this.documentGroup.get(fechapgrd).updateValueAndValidity();
    } else {
      this.documentGroup.get(numpgrd).clearValidators();
      this.documentGroup.get(numpgrd).setValue('');
      this.documentGroup.get(numpgrd).disable();
      this.documentGroup.get(numpgrd).updateValueAndValidity();
      this.documentGroup.get(accionpgrd).clearValidators();
      this.documentGroup.get(accionpgrd).disable();
      this.documentGroup.get(accionpgrd).setValue(false);
      this.documentGroup.get(accionpgrd).updateValueAndValidity();
      this.documentGroup.get(fechapgrd).clearValidators();
      this.documentGroup.get(fechapgrd).disable();
      this.documentGroup.get(fechapgrd).setValue('');
      this.documentGroup.get(fechapgrd).updateValueAndValidity();
    }
    this.documentGroup.get(pgrd).setValue(value);
  }


  opcionpeligro(dni : string, codlocal : string, value : number) {
    let index = this.listDirectores.findIndex((f:any) => f.dni_director === dni && f.codlocal === codlocal);
    if(index !== -1){
      this.listDirectores[index].pgrdaccionpeligro = value;
    }
  }

  opcionplano(dni : string, codlocal : string, value : boolean) {
    let index = this.listDirectores.findIndex((f:any) => f.dni_director === dni && f.codlocal === codlocal);
    if(index !== -1){
      this.listDirectores[index].tieneplano = value;
    }
    let croquispgrd = dni+"-"+codlocal+"_croquis";
    if(value) {
      this.documentGroup.controls[croquispgrd].setValue('');
      this.documentGroup.controls[croquispgrd].disable();
      this.documentGroup.controls[croquispgrd].updateValueAndValidity();
    } else {
      this.documentGroup.controls[croquispgrd].enable();
    }
  }

  opcioncroquis(dni : string, codlocal : string, value : boolean) {
    let index = this.listDirectores.findIndex((f:any) => f.dni_director === dni && f.codlocal === codlocal);
    if(index !== -1){
      this.listDirectores[index].tienecroquis = value;
    }
  }

  SaveDatosGenerales() {
    let pgrd : any = "false";
    let accion : any = "false";
    let peligro : any = 0;
    let plano : any = "false";
    let arrayErros : any[] = [];
    let codigoLocal : string = "";
    let codigoModular : string = "";
    let identificador : string = "";
    let director : string = "";
    let arrayResult : any = [];
    Object.entries(this.documentGroup.value).forEach(val => {
      let idIdentificador : string[] = val[0].split('_');
      let etiqueta = String(idIdentificador[1]);
      if(etiqueta === 'codlocal') {
        codigoLocal = String(val[1]);
      }

      if(etiqueta === 'codmodular') {
        codigoModular = String(val[1]);
      }

      if(etiqueta === 'dni') {
        identificador = String(val[1]);
      }
      
      if(etiqueta === 'pgrd') {
        pgrd = val[1] == 1;
        arrayResult.push({
          codlocal: codigoLocal,
          codmodular: codigoModular,
          dni: identificador,
          director: director,
          pgrd: pgrd,
          numrd: "",
          fechard: "",
          accion: false,
          peligro: 0,
          peligrodesc: "",
          plano: false,
          croquis: false
        });
      }
      
      if(etiqueta === 'rdpgrd') {
        let index = arrayResult.findIndex((f:any) => f.dni === identificador.toString() && f.codlocal === codigoLocal);
        if(pgrd) {
          if(val[1] !== "" || val[1].length !== 0) {
            arrayResult[index].numrd = String(val[1]);
          } else {
            arrayErros.push("El dato del numero de RD esta incompleto del director con DNI "+idIdentificador[0]);
          }
        } else {
          arrayResult[index].numrd = "";
        }
      }
      if(etiqueta === 'fechapgrd') {
        let index = arrayResult.findIndex((f:any) => f.dni === identificador.toString() && f.codlocal === codigoLocal);
        if(pgrd) {
          let fecha = moment(String(val[1])).format('YYYY-MM-DD');
          if(!isNaN(Date.parse(fecha))) {
            arrayResult[index].fechard = fecha;
          } else {
            arrayErros.push("El dato de la fecha de RD esta incompleto del director con DNI "+idIdentificador[0]);
          }
        } else {
          arrayResult[index].fechard = "";
        }
      }
      if(etiqueta === 'accion') {
        let index = arrayResult.findIndex((f:any) => f.dni === identificador.toString() && f.codlocal === codigoLocal);
        accion = val[1] == 1;
        if(pgrd) {
          if(val[1] !== "" || val[1].length !== 0) {
            arrayResult[index].accion = accion;
          } else {
            arrayErros.push("Necesita marcar una opción en la sección Acciones de Contingencia del director con DNI "+idIdentificador[0]);
          }
        } else {
          arrayResult[index].accion = false;
        }
      }
      if(etiqueta === 'peligro') {
        let index = arrayResult.findIndex((f:any) => f.dni === identificador.toString() && f.codlocal === codigoLocal);
        peligro = Number(val[1]);
        if(accion) {
          if(Number(val[1]) !== 0) {
            arrayResult[index].peligro = Number(val[1]);
          } else {
            arrayErros.push("Necesita marcar el peligro en la sección Acciones de Contingencia del director con DNI "+idIdentificador[0]);
          }
        } else {
          arrayResult[index].peligro = 0;
        }
      }
      if(etiqueta === 'peligrotro') {
        let index = arrayResult.findIndex((f:any) => f.dni === identificador.toString() && f.codlocal === codigoLocal);
        if(accion && peligro != 0) {
          if(peligro === 99 && val[1] === "") {
            arrayErros.push("Necesita ingresar el peligro del director con DNI "+idIdentificador[0]);
          } else {
            arrayResult[index].peligrodesc = String(val[1]);
          }
        } else {
          arrayResult[index].peligrodesc = "";
        }
      }
      if(etiqueta === 'plano') {
        let index = arrayResult.findIndex((f:any) => f.dni === identificador.toString() && f.codlocal === codigoLocal);
        plano = val[1] == 1;
        if(val[1] !== "" || val[1].length !== 0) {
          arrayResult[index].plano = plano;
        } else {
          arrayResult[index].plano = false;
        }
      }
      if(etiqueta === 'croquis') {
        let index = arrayResult.findIndex((f:any) => f.dni === identificador.toString() && f.codlocal === codigoLocal);
        if(!plano) {
          arrayResult[index].croquis = Boolean(val[1]);
        } else {
          arrayResult[index].croquis = false;
        }
      }
    })

    if(arrayErros.length) {
      this.toastr.info(arrayErros.join(), 'Información');
      return;
    }

    this.modalService.showModalLoader(true);
    let request : any = {
      cficha: this.fichaId,
      arrayrpta: arrayResult,
    }
    this.monitoreoService.saveDocumentPgrd(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      if (result.code == 200) {
        if(result.result.length > 0){
          let cficha : number = Number(this.fichaId);
          this.modalService.showModalLoader(true);
          this.documentGroup.reset();
          this.cargarData(cficha);
          if(result.result[0].codigo === 0) {
            this.toastr.info(result.result[0].mensaje, 'Información');  
          } else {
            this.toastr.success('Se guardo correctamente!', 'Exitoso');
          } 
        }
      }
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }

  countPlanes() : number {
    let countPlan : number = 0;
    this.dataSource.data.forEach(element=>{
      let key : string = element.dni_director+"-"+element.codlocal;
      countPlan += this.documentGroup.get(key+'_pgrd').value? 1 : 0;
    });
    return countPlan;
  }

  countAccion() : number {
    let countAccion : number = 0;
    this.dataSource.data.forEach(element=>{
      let key : string = element.dni_director+"-"+element.codlocal;
      countAccion += this.documentGroup.get(key+'_accion').value? 1 : 0;
    });
    return countAccion;
  }

  countPlano() : number {
    let countPlan : number = 0;
    this.dataSource.data.forEach(element=>{
      let key : string = element.dni_director+"-"+element.codlocal;
      countPlan += this.documentGroup.get(key+'_plano').value? 1 : 0;
    });
    return countPlan;
  }

  countCroquis() : number {
    let countCroquis : number = 0;
    this.dataSource.data.forEach(element=>{
      let key : string = element.dni_director+"-"+element.codlocal;
      countCroquis += this.documentGroup.get(key+'_croquis').value? 1 : 0;
    });
    return countCroquis;
  }

  backForm(){
    this.location.back();
  }

}
