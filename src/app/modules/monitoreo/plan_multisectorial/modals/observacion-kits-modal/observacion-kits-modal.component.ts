import { Component, OnInit, Inject } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog, MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { ItemTableDistribucionViewModel } from '../../mantenimiento/viewmodels/item-table-distribucion.viewmodel';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ListSaveInstitucionPlanMultRequest } from 'src/app/agents/monitoreo/plan_multisectorial/actas/request/get_save_institucion_plan_mult.request';

@Component({
  selector: 'app-observacion-kits-modal',
  templateUrl: './observacion-kits-modal.component.html',
  styleUrls: ['./observacion-kits-modal.component.css']
})
export class ObservacionKitsModalComponent implements OnInit {
  estadoComentario = new FormControl(this.data.estado.toString());
  observacion : string;

  constructor(public dialogRef: MatDialogRef<ObservacionKitsModalComponent>,
    private monitoreoService : MonitoreoService,
    public modalService : ModalService,
    @Inject(MAT_DIALOG_DATA) public data: ItemTableDistribucionViewModel) { 
      this.observacion = data.observacion;
    }

  ngOnInit(): void {
  }
  saveObservaciones() {
    let request = new ListSaveInstitucionPlanMultRequest();
    let array : ItemTableDistribucionViewModel[] = [];
    array.push(this.data);
    array.forEach(element => {
      request.cplan = element.cplan,
      request.cdetalle = element.cdetalle,
      request.cantidad_kits = element.cantidad_kits,
      request.director = element.director,
      request.observacion = this.observacion,
      request.fecha_recepcion = element.fecha_recepcion,
      request.estado = this.estadoComentario.value,
      request.fecha_salida_ugel = element.fecha_salida_ugel,
      request.fecha_recepcion_ie = element.fecha_recepcion_ie,
      request.usokit = element.usokit,
      request.aniouso = element.aniouso,
      request.opc_no_uso = element.opc_no_uso,
      request.descip_opc_no = element.descip_opc_no,
      request.correo = element.correo,
      request.celular = element.celular,
      request.nombre_archivo = element.nombre_archivo,
      request.url_archivo = element.url_archivo,
      request.mantenimiento = "C"
    });
    this.monitoreoService.saveActasPlanMult(request).subscribe(result=>{
      this.modalService.showModalLoader(false);
    });
  }

}
