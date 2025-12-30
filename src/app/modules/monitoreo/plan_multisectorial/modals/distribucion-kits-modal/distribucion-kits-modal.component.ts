import { Component, OnInit, Inject } from '@angular/core';
import { MatDialog, MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { ItemTableDistribucionViewModel } from '../../mantenimiento/viewmodels/item-table-distribucion.viewmodel';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ListSaveSalidaUgelKitsRequest } from 'src/app/agents/monitoreo/plan_multisectorial/mantenimiento/request/get_save_salida_ugel_kits.request';
import { ModalService } from 'src/app/services/modal/modal.service';

@Component({
  selector: 'app-distribucion-kits-modal',
  templateUrl: './distribucion-kits-modal.component.html',
  styleUrls: ['./distribucion-kits-modal.component.css']
})
export class DistribucionKitsModalComponent implements OnInit {
  aniosalida = new FormControl(new Date());
  anioentrega = new FormControl(new Date());
  totalkits : number;

  constructor(public dialogRef: MatDialogRef<DistribucionKitsModalComponent>,
    private monitoreoService : MonitoreoService,
    public modalService : ModalService,
    @Inject(MAT_DIALOG_DATA) public data: ItemTableDistribucionViewModel[]) {
      this.totalkits = 0;
    }

  ngOnInit(): void {
    let sumTotal : number = 0;
    this.data.forEach(element => {
      sumTotal+=element.cantidad_kits;
    });
    this.totalkits = sumTotal;
  }
  saveDistribucion(){
    this.modalService.showModalLoader(true);
    let array : any[] = [];
    let request = new ListSaveSalidaUgelKitsRequest();
    this.data.forEach(x => {
      array.push({
        cdetalle : x.cdetalle,
        nro_kits : x.cantidad_kits,
      });
    });
    request.fecha_registros = this.aniosalida.value;
    request.fecha_estimados = this.anioentrega.value;
    request.arraycdetalle = array;
    this.monitoreoService.salidaUgelKits({fecha_registros:this.aniosalida.value,fecha_estimados : this.anioentrega.value,arraycdetalle:array}).subscribe(result => {
      this.modalService.showModalLoader(false);
    });

  }

}
