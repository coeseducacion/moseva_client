import { Component, OnInit, Inject } from '@angular/core';
import { MatDialog, MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ItemTableDistribucionViewModel } from '../../mantenimiento/viewmodels/item-table-distribucion.viewmodel';
import { ListSaveSalidaUgelKitsRequest } from 'src/app/agents/monitoreo/plan_multisectorial/mantenimiento/request/get_save_salida_ugel_kits.request';

@Component({
  selector: 'app-distribucion-kits-ugel-modal',
  templateUrl: './distribucion-kits-ugel-modal.component.html',
  styleUrls: ['./distribucion-kits-ugel-modal.component.css']
})
export class DistribucionKitsUgelModalComponent implements OnInit {
  aniorecepcion = new FormControl(new Date());
  pecosa: number;
  totalkits : number;

  constructor(public dialogRef: MatDialogRef<DistribucionKitsUgelModalComponent>,
    private monitoreoService : MonitoreoService,
    public modalService : ModalService,
    @Inject(MAT_DIALOG_DATA) public data: ItemTableDistribucionViewModel[]) {
      this.pecosa = 0;
      this.totalkits = 0;
    }

  ngOnInit(): void {
    let sumTotal : number = 0;
    this.data.forEach(element => {
      sumTotal+=element.cantidad_kits;
    });
    this.totalkits = sumTotal;
  }

  saveDistribucionUgel(){
    this.modalService.showModalLoader(true);
    let array : any[] = [];
    let request = new ListSaveSalidaUgelKitsRequest();
    this.data.forEach(x => {
      array.push({
        cdetalle : x.cdetalle,
        nro_kits : x.cantidad_kits,
      });
    });
    request.fecha_registros = this.aniorecepcion.value;
    this.monitoreoService.recepcionUgelKits({fecha_registros:this.aniorecepcion.value,nro_pecosa:this.pecosa,arraycdetalle:array}).subscribe(result => {
      this.modalService.showModalLoader(false);


    });
  }

}
