import { Component, OnInit, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { UserService } from 'src/app/services/user/user.service';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ItemDatosGeneralesViewModel } from '../../viewmodels/item-datos-generales-viewmodel';
import { UserDateResponse } from 'src/app/agents/user/response/list_user.response';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-cambio-password-modal',
  templateUrl: './cambio-password-modal.component.html',
  styleUrls: ['./cambio-password-modal.component.css']
})
export class CambioPasswordModalComponent implements OnInit {
  firstFormGroup : FormGroup;
  passwordNow : string;
  passwordNew : string;

  constructor(public dialogRef: MatDialogRef<CambioPasswordModalComponent>,
    private fb: FormBuilder,
    private monitoreoService : MonitoreoService,
    private parametroService : ParametroService,
    private userService : UserService,
    public modalService : ModalService,
    private toastr: ToastrService,
    @Inject(MAT_DIALOG_DATA) public data: ItemDatosGeneralesViewModel) {
      this.passwordNow = "";
      this.passwordNew = "";
      this.firstFormGroup = this.fb.group({
        user: [this.data.user, Validators.required],
        password: ['', Validators.required],
        nombres: [this.data.nombres],
        apellido_1: [this.data.apellido_1],
        apellido_2: [this.data.apellido_2],
        dni: [this.data.dni],
        celular: [this.data.celular],
        telefono: [this.data.telefono],
        correo: [this.data.correo],
        cdepartamento: [this.data.cdepartamento],
        cprovincia: [this.data.cprovincia],
        cdistrito: [this.data.cdistrito],
        ccentro_poblado: [this.data.ccentro_poblado],
        cmacro: [this.data.cmacro],
        cregion: [this.data.cregion],
        cdre: [this.data.cdre],
        cugel: [this.data.cugel],
        ctipocont: [this.data.ctipocont],
        ccondicion: [this.data.ccondicion],
        ccargo: [this.data.ccargo],
        ctiposexo: [this.data.ctiposexo],
        finicontrato: [this.data.finicontrato],
        ffincontrato: [this.data.ffincontrato],
        mantenimiento : 'C',
        token:'',
        transaccion:'',
        ipaddress:''
      });
    }

  ngOnInit(): void {
  }

  savePasswordGenerales() {
    let request = new UserDateResponse();
    request = this.firstFormGroup.value;
    if(this.firstFormGroup.valid) {
      if(this.validate()){
        this.modalService.showModalLoader(true);
        this.userService.SaveDatosGenerales(request).subscribe(result => {
          this.toastr.success("La contraseña se cambio correctamente", 'Exitoso');
          this.modalService.showModalLoader(false);
          this.dialogRef.close();
        });
      }
    }
  }
  validate(){
    let bool : boolean = true;
    if(this.passwordNow !== this.data.password){
      this.toastr.info("La contraseña ingresada no es la actual", 'Advertencia');
      bool = false;
      return bool;
    }
    let nuevoPassword = this.firstFormGroup.controls['password'].value;
    if(this.passwordNew !== nuevoPassword){
      this.toastr.info("La contraseña nueva no coincide", 'Advertencia');
      bool = false;
      return bool;
    }
    if(nuevoPassword === this.data.password){
      this.toastr.info("La contraseña nueva debe ser distinta", 'Advertencia');
      bool = false;
    }
    return bool;
  }
}
