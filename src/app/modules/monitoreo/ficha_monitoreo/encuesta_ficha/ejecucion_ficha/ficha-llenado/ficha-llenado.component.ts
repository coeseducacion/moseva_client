import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { ListFichaEditViewmodel } from '../viewmodels/list-ficha-edit.viewmodel';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ListFichaCabeceraRequest } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-llenado/request/list-ficha-cabecera.request';
import { ListFichaCabeceraResponse } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-llenado/result/list-ficha-cabecera.result';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ListParametroResponse } from 'src/app/agents/parametros/response/list-parametro.response';
import { ListSaveCabeceraRequest } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-llenado/request/list-save-cabecera.request';
import { ListAlternativasFichaResponse } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-llenado/response/list-alternativas-ficha.response';
import { map, pairwise, startWith, skip } from 'rxjs/operators';
import { ModalService } from 'src/app/services/modal/modal.service';
import { DatePipe } from '@angular/common';
import * as moment from 'moment';
import { MatDialog } from '@angular/material/dialog';
import { FichaLlenadoModalComponent } from '../../../modal/ejecucion/ficha-llenado-modal/ficha-llenado-modal.component';
import { ToastrService } from 'ngx-toastr';
import { Location } from '@angular/common';

export const MY_FORMATS = {
  parse: {
    dateInput: 'DD/MM/YYYY',
  },
  display: {
    dateInput: 'DD/MM/YYYY',
    monthYearLabel: 'DD MM YYYY',
    monthYearA11yLabel: 'YYYY',
  },
};

@Component({
  selector: 'app-ficha-llenado',
  templateUrl: './ficha-llenado.component.html',
  styleUrls: ['./ficha-llenado.component.css'],
  providers: [
    { 
      provide: MAT_DATE_FORMATS, useValue: MY_FORMATS
     },
  ]
})
export class FichaLlenadoComponent implements OnInit {
  firstFormGroup : FormGroup;
  secondFormGroup : any;
  fichaEdit: ListFichaEditViewmodel;
  loading = true;
  edicion = true;
  fichaRequest: ListFichaCabeceraRequest;
  cabecera: ListFichaCabeceraResponse[];
  preguntas: ListFichaCabeceraResponse[];
  respuestas: ListFichaCabeceraResponse[];
  archivos: ListFichaCabeceraResponse[];
  modulos: ListFichaCabeceraResponse[];
  departamento: ListParametroResponse[];
  provincia: ListParametroResponse[];
  distrito: ListParametroResponse[];
  centro: ListParametroResponse[];
  region: ListParametroResponse[];
  dre: ListParametroResponse[];
  ugel: ListParametroResponse[];
  nivel: ListParametroResponse[];
  caracteristica: ListParametroResponse[];
  modalidad: ListParametroResponse[];
  turno: ListParametroResponse[];
  condicion: ListParametroResponse[];
  macro: ListParametroResponse[];
  tsexo: ListParametroResponse[];
  educacion: ListParametroResponse[];
  lstCaract:string[] = [];
  lstTurno:string[] = [];
  lstNivel:string[] = [];
  nextPage:boolean = false;
  formularioId: Number;
  fichaBloque : any;
  periodo: number;
  lstArrayValidators : any;
  listArrayDependecia : any = [];
  listValidatorOnline : any = [];

  constructor(private fb: FormBuilder,
    private monitoreoService : MonitoreoService,
    private parametroService : ParametroService,
    private homeViewComponentComponent : HomeViewComponentComponent,
    private _formBuilder: FormBuilder,
    private datePipe: DatePipe,
    private router: Router,
    public modalService : ModalService,
    public dialog: MatDialog,
    private toastr: ToastrService,
    private location: Location,
    private route: ActivatedRoute) {
    this.fichaEdit = new ListFichaEditViewmodel();
    this.fichaRequest = new ListFichaCabeceraRequest();
    this.cabecera = [];
    this.preguntas = [];
    this.respuestas = [];
    this.archivos = [];
    this.modulos = [];
    this.departamento = [];
    this.provincia = [];
    this.distrito = [];
    this.centro = [];
    this.region = [];
    this.dre = [];
    this.ugel = [];
    this.nivel = [];
    this.caracteristica = [];
    this.modalidad = [];
    this.turno = [];
    this.condicion = [];
    this.macro = [];
    this.tsexo = [];
    this.educacion = [];
    this.periodo = 0;
    this.lstArrayValidators = [];
    let institucionId:number = 0;
    this.formularioId = 0;
    let fichaEditJson: any;
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['institucionId']);
      institucionId = Number(formularioParms);
    });
    const fichaEdit = localStorage.getItem('ficha'+institucionId.toString());
    if(fichaEdit != null) {
      fichaEditJson = JSON.parse(fichaEdit);
    }
    this.fichaEdit.fichaid = fichaEditJson.cficha;
    this.fichaEdit.institucionid = fichaEditJson.cinstitucion;
    this.fichaEdit.fichacabeceraid = fichaEditJson.cfichacabecera;
    this.fichaEdit.codmodular = fichaEditJson.codmodular;
    this.fichaEdit.mantenimiento = fichaEditJson.mantenimiento;
    this.edicion = fichaEditJson.mantenimiento == "U" ? true : false;

    this.firstFormGroup = this.fb.group({
      fvisitas: [{value:'',disabled: !this.edicion}, Validators.required],
      fvisitastr: [''],
      cfichacabecera:[0],
      cficha:[0],
      cinstitucion:[0],
      codmodular:[fichaEditJson.codmodular],
      nombre:[''],
      cdre:[0],
      cugel:[0],
      nivel_turno:[''],
      nivel_modalidad:[''],
      cant_hombres:[''],
      cant_mujeres:[''],
      cant_alumnos:[''],
      ccaracteristica:[''],
      cmodalidades:[''],
      cturnos:[''],
      cdepartamento:[0],
      cprovincia:[0],
      cdistrito:[0],
      c_centro_poblado:[0],
      cniveles:[''],
      nombres_dir: [{value:'',disabled: !this.edicion}, Validators.required],
      correo_dir: [{value:'',disabled: !this.edicion}, [Validators.required,Validators.pattern(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/)]],
      dni_dir: [{value:'',disabled: !this.edicion}, [Validators.required,Validators.pattern("^[0-9]*$"),Validators.minLength(8)]],
      celular_dir: [{value:'',disabled: !this.edicion},[Validators.minLength(9),Validators.pattern("^[0-9]*$")]],
      nombres_grd: [{value:'',disabled: !this.edicion}],
      correo_grd: [{value:'',disabled: !this.edicion}],
      dni_grd: [{value:'',disabled: !this.edicion}],
      celular_grd: [{value:'',disabled: !this.edicion}],
      tiempocargo_dir_anio:[0],
      tiempocargo_dir_mes:[0],
      tiempocargo_grd_anio:[0],
      tiempocargo_grd_mes:[0],
      cant_alum_mayor:[0],
      cniveles_prof:[''],
      cmodalidades_prof:[''],
      nivel_modalidad_prof:[''],
      cant_profesores:[0],
      ccondicion_dir:[0],
      ccondicion_grd:[0],
      mantenimiento: ['I'],
      cusuario: [0]
    });
  }

  ngOnInit(): void {
    let parametro = new GetParametroRequest();
    parametro.parametros = "CARACT,TURNO,EDUCAC,MODAL,NIVEL";
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.caracteristica = result.filter(x=>x.dtipo == "CARACT" && x.estado == 0);
      this.turno = result.filter(x=>x.dtipo == "TURNO" && x.estado == 0);
      this.educacion = result.filter(x=>x.dtipo == "EDUCAC" && x.estado == 0);
      this.modalidad = result.filter(x=>x.dtipo == "MODAL" && x.estado == 0);
      this.nivel = result.filter(x=>x.dtipo == "NIVEL" && x.estado == 0);
    });
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.cargarData();
  }
  cargarData() {
    this.fichaRequest = this.fichaEdit;
    this.monitoreoService.listFichaMonitoreo(this.fichaRequest).subscribe(result => {
      this.loading = false;
      if (result.code == 200) {
        this.cabecera = result.result.filter((x: ListAlternativasFichaResponse) => x.tipo == 1);
        this.preguntas = result.result.filter((x: ListAlternativasFichaResponse) => x.tipo == 2);
        this.respuestas = result.result.filter((x: ListAlternativasFichaResponse) => x.tipo == 3);
        this.archivos = result.result.filter((x: ListAlternativasFichaResponse) => x.tipo == 4);
        this.modulos = result.result.filter((x: ListAlternativasFichaResponse) => x.tipo == 5);
        this.fichaBloque = [...new Set(this.preguntas.map(item => item.cusuario))];
        const periodoList = [...new Set(this.cabecera.map(item => item.periodo))];
        if(periodoList.length > 0){
          this.periodo = periodoList[0];
        }
        this.cargaTemplate();
        this.updateDatosGenerales(this.cabecera);
      }
    });
  }

  backForm(){
    this.location.back();
  }

  updateDatosGenerales(respuesta:ListFichaCabeceraResponse[]){
    respuesta.forEach(x=>{
      x.ccaracteristica.split(',').forEach(car => {
        if(car != "") {
          this.lstCaract.push(car);
        }
      });
      x.cturnos.split(',').forEach(tur => {
        if(tur != "") {
          this.lstTurno.push(tur);
        }
      });
      x.cniveles.split(',').forEach(niv => {
        if (niv != "") {
          this.lstNivel.push(niv);
        }
      });
      let nomDirValidate = x.nombres_dir == '' || x.nombres_dir == null ? this.modulos[0].provincia : x.nombres_dir;
      let emailDirValidate = x.correo_dir == '' || x.correo_dir == null ? this.modulos[0].distrito : x.correo_dir;
      let dniDirectorValidate = x.dni_dir == '' || x.dni_dir == null ? this.modulos[0].centro_poblado : x.dni_dir;
      let celDirectorValidate = x.celular_dir == '' || x.celular_dir == null ? this.modulos[0].dre : x.celular_dir;
      if(x.cfichacabecera == 0) {
        this.firstFormGroup.controls['fvisitas'].setValue(new Date());
      } else {
        let fecha = x.fvisitas;
        fecha += " 01:00";
        let fechaf : Date = new Date(fecha);
        this.firstFormGroup.controls['mantenimiento'].setValue('U');
        this.firstFormGroup.controls['fvisitas'].setValue(fechaf);
        this.firstFormGroup.controls['fvisitastr'].setValue(x.fvisitas);
        this.nextPage = true;
      }
      this.firstFormGroup.controls['cfichacabecera'].setValue(x.cfichacabecera);
      this.firstFormGroup.controls['cficha'].setValue(x.cficha);
      this.firstFormGroup.controls['cinstitucion'].setValue(x.cinstitucion);
      // this.firstFormGroup.controls['codmodular'].setValue(x.codmodular);
      this.firstFormGroup.controls['nombre'].setValue(x.nombre);
      this.firstFormGroup.controls['cdre'].setValue(x.cdre);
      this.firstFormGroup.controls['cugel'].setValue(x.cugel);
      this.firstFormGroup.controls['nivel_turno'].setValue(x.nivel_turno);
      this.firstFormGroup.controls['nivel_modalidad'].setValue(x.nivel_modalidad);
      this.firstFormGroup.controls['cant_hombres'].setValue(x.cant_hombres==null?"":x.cant_hombres);
      this.firstFormGroup.controls['cant_mujeres'].setValue(x.cant_mujeres==null?"":x.cant_mujeres);
      this.firstFormGroup.controls['cant_alumnos'].setValue(x.cant_alumnos==null?"":x.cant_alumnos);
      this.firstFormGroup.controls['ccaracteristica'].setValue(x.ccaracteristica);
      this.firstFormGroup.controls['cmodalidades'].setValue(x.cmodalidades);
      this.firstFormGroup.controls['cturnos'].setValue(x.cturnos);
      this.firstFormGroup.controls['cdepartamento'].setValue(x.cdepartamento);
      this.firstFormGroup.controls['cprovincia'].setValue(x.cprovincia);
      this.firstFormGroup.controls['cdistrito'].setValue(x.cdistrito);
      this.firstFormGroup.controls['c_centro_poblado'].setValue(x.c_centro_poblado);
      this.firstFormGroup.controls['cniveles'].setValue(x.cniveles);
      this.firstFormGroup.controls['nombres_dir'].setValue(nomDirValidate);
      this.firstFormGroup.controls['correo_dir'].setValue(emailDirValidate);
      this.firstFormGroup.controls['dni_dir'].setValue(dniDirectorValidate);
      this.firstFormGroup.controls['celular_dir'].setValue(celDirectorValidate);
      this.firstFormGroup.controls['nombres_grd'].setValue(x.nombres_grd);
      this.firstFormGroup.controls['correo_grd'].setValue(x.correo_grd);
      this.firstFormGroup.controls['dni_grd'].setValue(x.dni_grd);
      this.firstFormGroup.controls['celular_grd'].setValue(x.celular_grd);
      this.firstFormGroup.controls['tiempocargo_dir_anio'].setValue(x.tiempocargo_dir_anio);
      this.firstFormGroup.controls['tiempocargo_dir_mes'].setValue(x.tiempocargo_dir_mes);
      this.firstFormGroup.controls['tiempocargo_grd_anio'].setValue(x.tiempocargo_grd_anio);
      this.firstFormGroup.controls['tiempocargo_grd_mes'].setValue(x.tiempocargo_grd_mes);
      this.firstFormGroup.controls['cniveles_prof'].setValue(x.cniveles_prof);
      this.firstFormGroup.controls['cmodalidades_prof'].setValue(x.cmodalidades_prof);
      this.firstFormGroup.controls['nivel_modalidad_prof'].setValue(x.nivel_modalidad_prof);
      this.firstFormGroup.controls['cant_profesores'].setValue(x.cant_profesores);
    });
  }

  SaveDatosGenerales() {
    this.modalService.showModalLoader(true);
    let arrayCarac = this.lstCaract;
    let arrayTurno = this.lstTurno;
    let arrayNivel = this.lstNivel;
    let valfech = this.firstFormGroup.controls['fvisitas'].value;
    let fecha = moment(String(valfech)).format('YYYY-MM-DD');
    //#region Actulizar valores form
    this.firstFormGroup.controls['cniveles'].setValue(arrayNivel+",");
    this.firstFormGroup.controls['cturnos'].setValue(arrayTurno+",");
    this.firstFormGroup.controls['ccaracteristica'].setValue(arrayCarac+",");
    this.firstFormGroup.controls['fvisitastr'].setValue(fecha);
    
    //#endregion
    let formulario: ListSaveCabeceraRequest = this.firstFormGroup.value;
    if(this.firstFormGroup.valid) {
      this.monitoreoService.saveDatosGenerlesFicha(formulario).subscribe(result => {
        this.modalService.showModalLoader(false);
        if (result.code == 200) {
          if(result.result.length > 0) {
            if(result.result[0].codigo === 0) {
              this.toastr.info(result.result[0].mensaje, 'Error');
              return;
            }
          }
          this.toastr.success('Se guardo correctamente!', 'Exitoso');
          let request = {
            cficha : this.fichaEdit.fichaid,
            cinstitucion: this.fichaEdit.institucionid,
            cfichacabecera : result.result[0].codigo,
            mantenimiento : this.fichaEdit.mantenimiento
          }
          this.fichaEdit.fichacabeceraid = result.result[0].codigo;
          localStorage.setItem('ficha'+this.fichaEdit.institucionid.toString(), JSON.stringify(request));
          this.firstFormGroup.controls['cfichacabecera'].setValue(result.result[0].codigo);
          if (result.result[0].codigo) {
            this.firstFormGroup.controls['mantenimiento'].setValue('U');
            this.nextPage = true;
          }
        } else {
          this.toastr.error(result.result[0].mensaje,"Error");
        }
      });
    } else {
      this.modalService.showModalLoader(false);
      this.toastr.error("Complete los campos correctamente","Error");
    }
  }

  cargaTemplate() {
    let label : string = "";
    let group : any ={};
    this.respuestas.forEach(res =>{
      if(res.cprovincia == 1){
        label = res.cficha.toString();
        if (res.centro_poblado === "radio") {
          label = res.cfichacabecera.toString()+"_radio";
          if(group[label] === undefined || group[label].value != (res.cusuario === res.cficha ? res.cficha:group[label].value)) {
            group[label]=new FormControl({value:res.cusuario === res.cficha ? res.cficha : '',disabled:!this.edicion},Validators.required);
          }
        } else if (res.centro_poblado === "text" || res.centro_poblado === "textarea") {
          group[label]=new FormControl({value:res.provincia,disabled:!this.edicion},Validators.required);
        }else if (res.centro_poblado === "date") {
          label = res.cficha.toString()+"_date";
          if(res.provincia !== ""){
            res.provincia += " 01:00";
            let fecha : Date = new Date(res.provincia);
            group[label]=new FormControl({value :fecha,disabled:!this.edicion},Validators.required);
          } else {
            group[label]=new FormControl({value:"",disabled:!this.edicion},Validators.required);
          }
        } else {
          if (res.cusuario === res.cficha){
            group[label]=new FormControl({value:res.cficha,disabled:!this.edicion},Validators.required);
          } else {
            group[label]=new FormControl({value:'',disabled:!this.edicion},Validators.required);
          }
        }
        if(res.distrito === "S"){
          label = res.cficha.toString()+"_extra";
          if (res.dre === "radio") {
            label = res.cfichacabecera.toString()+"_radio_extra";
            if(group[label] === undefined || group[label].value != (res.cusuario === res.cficha ? res.cficha:group[label].value)) {
              group[label]=new FormControl({value:res.cusuario === res.cficha ? res.nombre : '',disabled:!this.edicion},Validators.required);
            }
          } else if (res.dre === "text" || res.dre === "textarea") {
            group[label]=new FormControl({value:res.nombre,disabled:!this.edicion},Validators.required);
          }else if (res.dre === "date") {
            label = res.cficha.toString()+"_date_extra";
            if(res.nombre !="") {
              res.provincia += " 01:00";
              let fechaD : Date = new Date(res.provincia);
              group[label]=new FormControl({value:fechaD,disabled:!this.edicion},Validators.required);
            } else {
              group[label]=new FormControl({value:"",disabled:!this.edicion},Validators.required);
            }
            
          } else {
            if (res.cusuario === res.cficha){
              group[label]=new FormControl({value:res.cficha,disabled:!this.edicion},Validators.required);
            } else {
              group[label]=new FormControl({value:'',disabled:!this.edicion},Validators.required);
            }
          }
        }
      } else {
        label = res.cficha.toString();
        if (res.centro_poblado === "radio") {
          label = res.cfichacabecera.toString()+"_radio";
          if(group[label] === undefined || group[label].value != (res.cusuario === res.cficha ? res.cficha:group[label].value)) {
            group[label]=new FormControl({value:res.cusuario === res.cficha ? res.cficha : '',disabled:!this.edicion});
          }
        } else if (res.centro_poblado === "text" || res.centro_poblado === "textarea") {
          if(res.periodo != 0 || res.periodo != null) {
            let type = this.respuestas.filter(f=>f.cficha == res.periodo);
            if(type.length != 0){
              let newlabel = type[0].centro_poblado ==="text" || type[0].centro_poblado === "textarea" ? type[0].cficha : type[0].centro_poblado ==="radio"?res.cfichacabecera.toString()+"_"+type[0].centro_poblado:type[0].centro_poblado ==="date"?type[0].cficha.toString()+"_date" : type[0].cficha;
              if(group[res.cfichacabecera.toString()+"_"+type[0].centro_poblado] != undefined){
                this.lstArrayValidators.push({"id":label,"dependencia":res.periodo,"formid":newlabel.toString()});
              }
            }
          }
          group[label]=new FormControl({value:res.provincia,disabled:!this.edicion});
        }else if (res.centro_poblado === "date") {
          label = res.cficha.toString()+"_date";
          if(res.periodo != 0 || res.periodo != null) {
            let type = this.respuestas.filter(f=>f.cficha == res.periodo);
            if(type.length != 0){
              let newlabel = type[0].centro_poblado ==="text" || type[0].centro_poblado === "textarea" ? type[0].cficha : type[0].centro_poblado ==="radio"?res.cfichacabecera.toString()+"_"+type[0].centro_poblado:type[0].centro_poblado ==="date"?type[0].cficha.toString()+"_date" : type[0].cficha;
              if(group[newlabel] != undefined){
              this.lstArrayValidators.push({"id":label,"dependencia":res.periodo,"formid":newlabel.toString()});
              }
            }
          }
          if(res.provincia !== ""){
            res.provincia += " 01:00";
            let fecha : Date = new Date(res.provincia);
            group[label]=new FormControl({value :fecha,disabled:!this.edicion});
          } else {
            group[label]=new FormControl({value:"",disabled:!this.edicion});
          }
        } else {
          if (res.cusuario === res.cficha){
            group[label]=new FormControl({value:res.cficha,disabled:!this.edicion});
          } else {
            group[label]=new FormControl({value:'',disabled:!this.edicion});
          }
        }
        if(res.distrito === "S") {
            label = res.cficha.toString()+"_extra";
            if (res.dre === "radio") {
              label = res.cfichacabecera.toString()+"_radio_extra";
              if(group[label] === undefined || group[label].value != (res.cusuario === res.cficha ? res.cficha:group[label].value)) {
                group[label]=new FormControl({value:res.cusuario === res.cficha ? res.nombre : '',disabled:!this.edicion});
              }
            } else if (res.dre === "text" || res.dre === "textarea") {
              group[label]=new FormControl({value:res.nombre,disabled:!this.edicion});
            }else if (res.dre === "date") {
              label = res.cficha.toString()+"_date_extra";
              if(res.nombre !="") {
                res.provincia += " 01:00";
                let fechaD : Date = new Date(res.provincia);
                group[label]=new FormControl({value:fechaD,disabled:!this.edicion});
              } else {
                group[label]=new FormControl({value:"",disabled:!this.edicion});
              }
              
            } else {
              if (res.cusuario === res.cficha){
                group[label]=new FormControl({value:res.cficha,disabled:!this.edicion});
              } else {
                group[label]=new FormControl({value:'',disabled:!this.edicion});
              }
            }
        }
      }
      if(res.periodo !== 0) {
        let filter = this.respuestas.filter(x=>x.cficha == res.periodo);
        if(filter.length > 0 && filter[0].centro_poblado === "radio" && filter[0].cficha === filter[0].cusuario && filter[0].departamento.toUpperCase() == "SI") {
          this.listValidatorOnline.push({"id":res.cficha,"formid":label,"alternativa" : res.centro_poblado,"idpadre": res.periodo});
        }
        this.listArrayDependecia.push({"idpadre":res.periodo,"alternativa":res.centro_poblado,"id":res.cficha,"formid":label});
      }
    });
    this.secondFormGroup = new FormGroup(group);
    this.lstArrayValidators.forEach((element:any) => {
      this.secondFormGroup.get(element.formid).valueChanges.subscribe((change:any) => {
        /* changes here */
        let group = this.respuestas.filter(x=>x.cficha === change);
        if(group.length > 0){
          let newlabel = group[0].centro_poblado ==="text" || group[0].centro_poblado === "textarea" ? group[0].cficha : group[0].centro_poblado ==="radio"?group[0].cfichacabecera.toString()+"_"+group[0].centro_poblado:group[0].centro_poblado ==="date"?group[0].cficha.toString()+"_date" : group[0].cficha;
          let valuefilter = this.lstArrayValidators.filter((x:any)=>x.formid === newlabel);
          if(valuefilter.length > 0) {
            valuefilter.forEach((y:any) => {
              if(y.dependencia === change){
                this.secondFormGroup.get(y.id.toString()).setValidators([Validators.required]);
                this.secondFormGroup.get(y.id.toString()).updateValueAndValidity();
              } else {
                this.secondFormGroup.get(y.id.toString()).setValidators([Validators.nullValidator]);
                this.secondFormGroup.get(y.id.toString()).setValue('');
                this.secondFormGroup.get(y.id.toString()).updateValueAndValidity();
              }
            });
          }
        }
      });
    });
    this.listArrayDependecia.forEach((element:any) => {
      this.secondFormGroup.get(element.formid).valueChanges.subscribe((val : boolean) => {
        let validate : number = val == null ? 0 : 1; 
        let idPadreChecked : any = [];
        let idChecked : any = [];
        if(val == true || val == false && validate > 0) {
          if(this.listValidatorOnline.length > 0 ) {
            this.listValidatorOnline.forEach((filter : any) => {
              if(filter.alternativa === "checkbox") {
                if(this.secondFormGroup.get(filter.formid).value) {
                  idChecked.push(filter.id);
                }
                if(idPadreChecked.indexOf(filter.idpadre) === - 1) {
                  idPadreChecked.push(filter.idpadre);
                }
              }
            });
            if(idPadreChecked.length > 0) {
              idPadreChecked.forEach((x : any) => {
                let contador : number = 0, totalArray : number = 0;
                totalArray = this.listArrayDependecia.filter((f:any) => f.idpadre === x).length;
                this.listArrayDependecia.filter((f:any) => f.idpadre === x).forEach((f:any) => {
                  if(idChecked.indexOf(f.id) === -1) {
                    this.secondFormGroup.get(f.formid).setValidators([Validators.nullValidator]);
                    this.secondFormGroup.get(f.formid).setValue(null);
                    this.secondFormGroup.get(f.formid).updateValueAndValidity({emitEvent: false, onlySelf: true, emitModelToViewChange : false, emitViewToModelChange : false});
                    totalArray--;
                  }
                  contador++;
                });
                if(totalArray === 0) {
                  this.listArrayDependecia.filter((f:any) => f.idpadre === x).forEach((f:any) => {
                    this.secondFormGroup.get(f.formid).setValidators([Validators.required]);
                    this.secondFormGroup.get(f.formid).setValue(null);
                    this.secondFormGroup.get(f.formid).updateValueAndValidity({emitEvent: false, onlySelf: true, emitModelToViewChange : false, emitViewToModelChange : false});
                  });
                }
              });
            } else {
              this.listArrayDependecia.forEach((f:any) => {
                if(idChecked.indexOf(f.id) === -1) {
                  this.secondFormGroup.get(f.formid).setValidators([Validators.required]);
                  this.secondFormGroup.get(f.formid).setValue(null);
                  this.secondFormGroup.get(f.formid).updateValueAndValidity({emitEvent: false, onlySelf: true, emitModelToViewChange : false, emitViewToModelChange : false});
                }
              });
            }
          }
        }
      });
    });
  }
  validateConditional(id : number, respuesta : string) {
    let flag_exists : boolean = false;
    let indexPosition : number = -1;
    let arrayFilter : any = [];
    let arrayGroup = this.respuestas.filter((f:any) => f.cficha === id);
    if(arrayGroup.length > 0) {
      arrayFilter = this.respuestas.filter((f:any) => f.cfichacabecera === arrayGroup[0].cfichacabecera);
    }
    arrayFilter.forEach((x : any) => {
      let indexBusqueda = this.listArrayDependecia.findIndex((f:any) => f.idpadre === x.cficha);
      if(indexBusqueda != -1) {
        flag_exists = true;
        indexPosition = indexBusqueda;
      }
    });
    if(flag_exists && indexPosition != -1) {
      this.listArrayDependecia.filter((x : any) => x.idpadre === this.listArrayDependecia[indexPosition].idpadre).forEach((element : any) => {
        if(respuesta == "SI") {
          this.secondFormGroup.get(element.formid).setValidators([Validators.required],{ emitEvent: false, onlySelf: true });
          this.secondFormGroup.get(element.formid).enable();
          this.secondFormGroup.get(element.formid).updateValueAndValidity({emitEvent: false, onlySelf: true, emitModelToViewChange : false, emitViewToModelChange : false});
          
          if(this.listValidatorOnline.findIndex((f:any) => f.id === element.id) === - 1) {
            this.listValidatorOnline.push({"id":element.id,"formid":element.formid,"alternativa" : element.alternativa,"idpadre": element.idpadre});
          }
        } else {
          this.secondFormGroup.get(element.formid).setValidators([Validators.nullValidator]);
          this.secondFormGroup.get(element.formid).setValue(null);
          this.secondFormGroup.get(element.formid).disable();
          this.secondFormGroup.get(element.formid).updateValueAndValidity({emitEvent: false, onlySelf: true, emitModelToViewChange : false, emitViewToModelChange : false});
          
          let indexArray = this.listValidatorOnline.findIndex((f:any) => f.id === element.id);
          if(indexArray !== - 1) {
            this.listValidatorOnline.splice(indexArray,1);
          }
        }
      });
    }
  }
  SaveRespuestas() {
    let arrayValor : any = [];
    Object.entries(this.secondFormGroup.value).forEach(val=>{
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
        } else if(val[0].indexOf('_extra') === -1) {
          if(val[1] !== false){
            arrayValor.push({
              respuesta: String(val[0]),
              descripcion: String(val[1] === true ?"":val[1]),
              descripcionextra: ""
            });
          }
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
        } else if(val[0].indexOf('_extra') !== -1) {
          let valor = val[0].replace("_extra","");
          let index = arrayValor.findIndex((f:any) => f.respuesta === String(valor));
          if(index !== -1) {
            arrayValor[index].descripcionextra = String(val[1]);
          }
        }
      }
    });
    let request : any = {
      cfichacabecera: this.fichaEdit.fichacabeceraid,
      cficha: this.fichaEdit.fichaid,
      cinstitucion: this.fichaEdit.institucionid,
      tipo: 1,
      arrayrpta: arrayValor,
    }
    this.modalService.showModalLoader(true);
    this.monitoreoService.saveFicha(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      if (result.code == 200) {
        if(result.result.length > 0){
          if(result.result[0].codigo === 0) {
            this.toastr.info(result.result[0].mensaje, 'Error');
          } else {
            this.toastr.success('Se guardo correctamente!', 'Exitoso');
          } 
        }
      }
    });
  }

  finalizarEncuesta() {
    if(!this.secondFormGroup.valid) {
      this.toastr.error('Falta completar los campos', 'Error');
      return;
    }

    let formulario: ListSaveCabeceraRequest = this.firstFormGroup.value;
    formulario.mantenimiento = "F";
    formulario.fvisitas = "01/01/1900";
    const dialogRef = this.dialog.open(FichaLlenadoModalComponent,{
      data: {},
      width: '280px'
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result){
        this.modalService.showModalLoader(true);
        this.monitoreoService.finalizarFicha(formulario).subscribe(result => {
          this.modalService.showModalLoader(false);
          if (result.code === 200) {
            if(result.result.codigo != 0){
              this.toastr.success(result.result.mensaje, 'Exitoso');
              this.router.navigate(['./lista-ficha-monitoreo/'+this.formularioId.toString()+"/"+"lista-institucion/"+this.fichaEdit.fichaid.toString()]);
            } else {
              this.toastr.error(result.result.mensaje, 'Error');
            }
          } else {
            this.toastr.error(result.result.mensaje, 'Error');
          }
        });
      }
    });
  }
  
  changeChecked(codigo:number, event:any, array:any) {
    let codStr = "|"+codigo.toString();
    if(event.checked) {
      let index = array.indexOf(codStr);
      if (index <= -1) {
        array.push(codStr);  
      }
    } else {
      let index = array.indexOf(codStr);
      if (index > -1) {
        array.splice(index, 1);
      }
    }
  }

  filterList(codigo: number, listado: any){
    var listNew = listado.filter((x:any) => x.dependencia == codigo && x.estado == 0);
    return listNew;
  }

}
