import { Component, Inject, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { SeguridadService } from 'src/app/services/seguridad/seguridad.service';
import { AppConstants } from 'src/app/shared/app.constants';

@Component({
  selector: 'app-aprobacion-plano',
  templateUrl: './aprobacion-plano.component.html',
  styleUrls: ['./aprobacion-plano.component.css']
})
export class AprobacionPlanoComponent implements OnInit {
  estadoComentario = new FormControl('O');
  observacion : string;

  constructor(public dialogRef: MatDialogRef<AprobacionPlanoComponent>,
      @Inject(MAT_DIALOG_DATA) public data: any,
      public modalService : ModalService,
      private monitoreoService : MonitoreoService,
      private toastr: ToastrService,
      private dispositivosService: SeguridadService) { 
        this.observacion = data.observacion;
      }

  ngOnInit(): void {
  }

  saveAprobacionPlano(){
    this.modalService.showModalLoader(true);
    const formData = new FormData();
    const authuser = this.monitoreoService.getSession();
    let cperfil = 0;
    if(authuser != null){
        cperfil = authuser.cperfil;
    }
    let request : any =  {
        opc : this.estadoComentario.value,
        cpriorizacion : this.data.cpriorizacion,
        anio : this.data.anio,
        cacta_dispositivo : this.data.cacta_dispositivo,
        codigo_local : this.data.codlocal,
        dni_director : this.data.dni_director,
        nombre_archivo : "",
        url_archivo : "",
        nombre_archivo_foto : "",
        url_archivo_foto : "",
        observacion : this.estadoComentario.value === 'A'? 'Aprobado' : this.observacion,
        cperfil : cperfil,
        eliminados : []
    };
    formData.append('arrayval',JSON.stringify(request));
    this.dispositivosService.savePlanoDispositivo(formData).subscribe(result => {
    this.modalService.showModalLoader(false);
    if(result.codigo === 200) {
        this.toastr.success(result.mensaje, 'Exitoso');
        this.dialogRef.close(true);
    } else {
        this.toastr.error(result.mensaje, 'Error');
    }
    }, error => {
        this.toastr.error("Error al guardar", 'Error');
        this.modalService.showModalLoader(false);
    });
  }

}
