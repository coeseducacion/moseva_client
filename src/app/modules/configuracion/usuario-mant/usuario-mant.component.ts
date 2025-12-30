import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { UserService } from 'src/app/services/user/user.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormControl } from '@angular/forms';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { AppConstants } from 'src/app/shared/app.constants';
import { UserDateResponse } from 'src/app/agents/user/response/list_user.response';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-usuario-mant',
  templateUrl: './usuario-mant.component.html',
  styleUrls: ['./usuario-mant.component.css']
})
export class UsuarioMantComponent implements OnInit {
  usuarioId : Number;
  cformulario : Number;
  loading : boolean = true;
  firstFormGroup : FormGroup;
  listPerfil : any;
  listDre : any;
  listUgel : any;
  listUgelChange : any;
  perfilSelected = new FormControl([]);

  constructor(private location: Location,private fb: FormBuilder,
    public user : UserService,
    private parametroService : ParametroService,
    public modalService : ModalService,
    private userService : UserService,
    private toastr: ToastrService,
    private route: ActivatedRoute) {
    this.usuarioId = 0;
    this.cformulario = 0;
    this.listPerfil = [];
    this.listDre = [];
    this.listUgel = [];
    this.listUgelChange = [];
    this.listUgel = [];

    this.firstFormGroup = this.fb.group({
      cusuario:0,
      user: ['', Validators.required],
      password: ['', Validators.required],
      nombres: [''],
      apellido_1: [''],
      apellido_2: [''],
      cperfil: [0],
      dni: [''],
      celular: [''],
      telefono: [''],
      estado: [true],
      correo: [''],
      cdepartamento: [0],
      cprovincia: [0],
      cdistrito: [0],
      ccentro_poblado: [0],
      cmacro: [0],
      cregion: [0],
      cdre: [0],
      cugel: [0],
      ctipocont: [0],
      ccondicion: [0],
      ccargo: [0],
      ctiposexo: [0],
      finicontrato: [''],
      ffincontrato: [''],
      mantenimiento : 'I',
      token:'',
      transaccion:'',
      ipaddress:'',
      perfiles:['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['usuarioId']);
      this.usuarioId = Number(formularioParms);
    });
    this.cargarDatos();
  }

  cargarDatos() {
    this.parametroService.listPerfil().subscribe(result => {
      this.listPerfil = result;
    });
    let parametro = new GetParametroRequest();
    parametro.parametros = "DRE,UGEL,";
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.listDre = result.filter(x=>x.dtipo == "DRE" && x.estado == 1);
      this.listUgel = result.filter(x=>x.dtipo == "UGEL" && x.estado == 1);
      this.cargarUsuario();
    });    
  }

  cargarUsuario() {
    let cusuario : Number = this.usuarioId;
    this.user.UserById(cusuario).subscribe(result => {
      this.loading = false;
      this.cargaTemplate(result);
    });
  }

  cargaTemplate(result : any) {
    if(this.usuarioId != 0) {
      this.firstFormGroup.controls['cusuario'].setValue(this.usuarioId);
      this.firstFormGroup.controls['user'].setValue(result.user);
      this.firstFormGroup.controls['password'].setValue(result.password);
      this.firstFormGroup.controls['nombres'].setValue(result.nombres);
      this.firstFormGroup.controls['apellido_1'].setValue(result.apellido_1);
      this.firstFormGroup.controls['apellido_2'].setValue(result.apellido_2);
      this.firstFormGroup.controls['cperfil'].setValue(0);
      this.firstFormGroup.controls['dni'].setValue(result.dni);
      this.firstFormGroup.controls['celular'].setValue(result.celular);
      this.firstFormGroup.controls['telefono'].setValue(result.telefono);
      this.firstFormGroup.controls['estado'].setValue(result.estado === 1);
      this.firstFormGroup.controls['correo'].setValue(result.correo);
      this.firstFormGroup.controls['cdepartamento'].setValue(result.cdepartamento);
      this.firstFormGroup.controls['cprovincia'].setValue(result.cprovincia);
      this.firstFormGroup.controls['cdistrito'].setValue(result.cdistrito);
      this.firstFormGroup.controls['ccentro_poblado'].setValue(result.ccentro_poblado);
      this.firstFormGroup.controls['cmacro'].setValue(result.cmacro);
      this.firstFormGroup.controls['cregion'].setValue(result.cregion);
      this.firstFormGroup.controls['cdre'].setValue(result.cdre);
      this.changeDre(result.cdre);
      this.firstFormGroup.controls['cugel'].setValue(result.cugel);
      this.firstFormGroup.controls['ctipocont'].setValue(result.ctipocont);
      this.firstFormGroup.controls['ccondicion'].setValue(result.ccondicion);
      this.firstFormGroup.controls['ccargo'].setValue(result.ccargo);
      this.firstFormGroup.controls['ctiposexo'].setValue(result.ctiposexo);
      this.firstFormGroup.controls['finicontrato'].setValue(result.finicontrato);
      this.firstFormGroup.controls['ffincontrato'].setValue(result.ffincontrato);
      this.firstFormGroup.controls['mantenimiento'].setValue("U");
      let arrayPerfil = result.perfiles.split(',');
      let arrayIdNumber : any = []
      let arrayId : string = "";
      for(let i = 0;i<arrayPerfil.length; i++) {
        if(arrayPerfil[i] != "") {
          arrayIdNumber.push(Number(arrayPerfil[i]));
          arrayId += arrayPerfil[i]+",";
        }
      }
      this.perfilSelected = new FormControl(arrayIdNumber);
      this.firstFormGroup.controls['perfiles'].setValue(arrayId);
    }
  }

  getValuePerfil() : string {
    return this.listPerfil.find((x:any)=>x.cperfil === this.perfilSelected.value[0]).perfil;
  }

  generatePassword() {
    let result = '';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_#0123456789';
    const charactersLength = characters.length;
    for (let i = 0; i < 10; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    this.firstFormGroup.controls['password'].setValue(result);
    this.toastr.info("Generado correctamente", 'Contraseña');
  }

  copyPassword() {
    this.toastr.info("Se copio el texto al portapapeles", 'Copiado');
  }

  saveUsuario() {
    let request = new UserDateResponse();
    this.firstFormGroup.controls['estado'].setValue(this.firstFormGroup.controls['estado'].value === true ? 1 : 0);
    this.firstFormGroup.controls['perfiles'].setValue(this.perfilSelected.value.join(","));
    request = this.firstFormGroup.value;
    if(this.firstFormGroup.valid) {
      this.modalService.showModalLoader(true);
      this.userService.SaveDatosGenerales(request).subscribe(result => {
        if(result.mensaje === "OK") {
          this.toastr.success("Se guardaron los datos correctamente", 'Exitoso');
          this.location.back();
        } else {
          this.toastr.error("Error al guardar:" + result.mensaje , 'Error');
        }        
        this.modalService.showModalLoader(false);
      }, error =>{
        this.modalService.showModalLoader(false);
      });
    } else {
      this.toastr.info("Falta completar los campos","Información");
    }
  }

  validateDre() {
    let validate : boolean = false;
    if(this.perfilSelected.value.length !== 0) {
      let filterPerfil : any = [];
      filterPerfil = this.listPerfil.filter((x:any)=> this.perfilSelected.value.includes(x.cperfil));
      if(filterPerfil != undefined) {
        let indexBusqueda = filterPerfil.findIndex((f:any) => f.sperfil === AppConstants.RolesPlataform.CoorLocal || f.sperfil === AppConstants.RolesPlataform.EspecDRE);
        if(indexBusqueda != -1) {
          validate = true;
        } else {
          this.firstFormGroup.controls['cdre'].setValue(0);
          this.firstFormGroup.controls['cugel'].setValue(0);
        }
      }
    }
    return validate;
  }

  validateUgel() {
    let validate : boolean = false;
    if(this.perfilSelected.value.length !== 0) {
      let filterPerfil : any = [];
      filterPerfil = this.listPerfil.filter((x:any)=> this.perfilSelected.value.includes(x.cperfil));
      if(filterPerfil != undefined) {
        let indexBusqueda = filterPerfil.findIndex((f:any) => f.sperfil === AppConstants.RolesPlataform.CoorLocal);
        if(indexBusqueda != -1) {
          validate = true;
        } else {
          this.firstFormGroup.controls['cdre'].setValue(0);
          this.firstFormGroup.controls['cugel'].setValue(0);
        }
      }
    }
    return validate;
  }

  changeDre(event : any) {
    this.listUgelChange= [];
    this.listUgelChange = this.listUgel.filter((x:any) => x.dependencia === event);
  }

  backForm() {
    this.location.back();
  }
}
