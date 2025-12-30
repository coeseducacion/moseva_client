import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ItemDatosGeneralesViewModel } from '../../viewmodels/item-datos-generales-viewmodel';
import { FormControl } from '@angular/forms';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { ListParametroResponse } from 'src/app/agents/parametros/response/list-parametro.response';
import { UserService } from 'src/app/services/user/user.service';
import { UserDateResponse } from 'src/app/agents/user/response/list_user.response';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-datos-generales-modal',
  templateUrl: './datos-generales-modal.component.html',
  styleUrls: ['./datos-generales-modal.component.css']
})
export class DatosGeneralesModalComponent implements OnInit {
  tipocontratolst: ListParametroResponse[];
  tipocontrato = new FormControl(this.data.ctipocont);
  firstFormGroup : FormGroup;

  constructor(public dialogRef: MatDialogRef<DatosGeneralesModalComponent>,
    private fb: FormBuilder,
    private parametroService : ParametroService,
    private userService : UserService,
    private toastr: ToastrService,
    public modalService : ModalService,
    @Inject(MAT_DIALOG_DATA) public data: ItemDatosGeneralesViewModel) {
      this.tipocontratolst = [];
      this.firstFormGroup = this.fb.group({
        user: [this.data.user, Validators.required],
        password: [this.data.password, Validators.required],
        nombres: [this.data.nombres, Validators.required],
        apellido_1: [this.data.apellido_1, Validators.required],
        apellido_2: [this.data.apellido_2, Validators.required],
        dni: [this.data.dni, Validators.required],
        celular: [this.data.celular, Validators.required],
        telefono: [this.data.telefono],
        correo: [this.data.correo, Validators.required],
        cdepartamento: [this.data.cdepartamento, Validators.required],
        cprovincia: [this.data.cprovincia, Validators.required],
        cdistrito: [this.data.cdistrito, Validators.required],
        ccentro_poblado: [this.data.ccentro_poblado, Validators.required],
        cmacro: [this.data.cmacro, Validators.required],
        cregion: [this.data.cregion, Validators.required],
        cdre: [this.data.cdre, Validators.required],
        cugel: [this.data.cugel, Validators.required],
        ctipocont: [this.data.ctipocont, Validators.required],
        ccondicion: [this.data.ccondicion, Validators.required],
        ccargo: [this.data.ccargo, Validators.required],
        ctiposexo: [this.data.ctiposexo, Validators.required],
        finicontrato: [this.data.finicontrato],
        ffincontrato: [this.data.ffincontrato],
        mantenimiento : 'D',
        token:'',
        transaccion:'',
        ipaddress:''
      });
    }

  ngOnInit(): void {
    let parametro = new GetParametroRequest();
    parametro.parametros = "TCONTRATO,";
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.tipocontratolst = result.filter(x=>x.dtipo == "TCONTRATO" && x.estado == 1);
    });
  }
  saveDatosGenerales() {
    let request = new UserDateResponse();
    this.firstFormGroup.controls['ctipocont'].setValue(this.tipocontrato.value);
    request = this.firstFormGroup.value;
    if(this.firstFormGroup.valid) {
      this.modalService.showModalLoader(true);
      this.userService.SaveDatosGenerales(request).subscribe(result => {
        this.toastr.success("Se guardaron los datos correctamente", 'Exitoso');
        this.modalService.showModalLoader(false);
        this.dialogRef.close();
      }, error => {
        this.modalService.showModalLoader(false);
      });
    } else {
      this.toastr.info("Falta completar campos", 'Información');
    }
  }

}
