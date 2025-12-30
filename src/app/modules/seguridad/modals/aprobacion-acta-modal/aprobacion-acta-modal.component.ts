import { animate, style, transition, trigger } from '@angular/animations';
import { Component, Inject, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { ItemGridPeriodoViewModel } from 'src/app/modules/territorio/viewmodels/item-grid-periodo.viewmodel';
import { ItemSelectAnioViewModel } from 'src/app/modules/territorio/viewmodels/item-select-anio.viewmodel';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { SeguridadService } from 'src/app/services/seguridad/seguridad.service';

@Component({
  selector: 'app-aprobacion-acta-modal',
  templateUrl: './aprobacion-acta-modal.component.html',
  styleUrls: ['./aprobacion-acta-modal.component.css'],
  animations: [
    // Definición de la animación de aparición/desaparición
    trigger('fadeInOut', [
      transition(':enter', [ // -> void => *
        style({ opacity: 0, transform: 'translateY(-10px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [ // -> * => void
        animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' }))
      ])
    ])
  ]
})
export class AprobacionActaModalComponent implements OnInit {
  estadoComentario = new FormControl('O');
  observacion : string = "";
  periodos: ItemGridPeriodoViewModel[] = [];
  selectedPeriodo : string;

  constructor(public dialogRef: MatDialogRef<AprobacionActaModalComponent>,
    private metasFisicasService : MetasFisicasService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public modalService : ModalService,
    private monitoreoService : MonitoreoService,
    private toastr: ToastrService,
    private dispositivosService: SeguridadService) {
      this.observacion = data.observacion;
      this.selectedPeriodo = "";
    }

  ngOnInit(): void {
    this.cargarData();
  }

  cargarData() {
    this.metasFisicasService.listPeriodoTrimestral(this.data.anio).subscribe(result => {
      if(result.length > 0) {
        this.periodos = result;
      }
    }, error => {
    });
  }

  saveAprobacionActa(){
    if(this.validarVerificacion() && this.estadoComentario.value === 'A') {
      this.toastr.error("Debe ingresar el trimestre", 'Error');
      return;
    }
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
      nombre_archivo : this.selectedPeriodo,
      url_archivo : '',
      url_archivo_foto : '',
      nombre_archivo_foto : '',
      observacion : this.estadoComentario.value === 'A'? 'Aprobado' : this.observacion,
      cperfil : cperfil
    };
    this.dispositivosService.updateActaDispositivo(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.codigo === 200) {
        this.toastr.success(result.mensaje, 'Exitoso');
        this.dialogRef.close(true);
      } else {
        this.toastr.error(result.mensaje, 'Error');
      }
    }, error => {
      this.toastr.error("Error al eliminar el archivo", 'Error');
      this.modalService.showModalLoader(false);
    });
  }
  validarVerificacion() : boolean {
    let result : boolean = false;
    result = this.selectedPeriodo === "";
    return result;
  }
}
