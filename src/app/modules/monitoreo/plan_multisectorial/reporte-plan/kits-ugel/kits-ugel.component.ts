import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { DateAdapter, MAT_DATE_FORMATS, NativeDateAdapter } from '@angular/material/core';
import { FormControl } from '@angular/forms';
import { ListSaveSalidaUgelKitsRequest } from 'src/app/agents/monitoreo/plan_multisectorial/mantenimiento/request/get_save_salida_ugel_kits.request';
class CustomDateAdapter extends NativeDateAdapter {
  format(date: Date): string {
    return `${date.getFullYear()}`;
  }
}

@Component({
  selector: 'app-kits-ugel',
  templateUrl: './kits-ugel.component.html',
  styleUrls: ['./kits-ugel.component.css'],
  providers: [
    { provide: DateAdapter, useClass: CustomDateAdapter },
    {
      provide: MAT_DATE_FORMATS,
      useValue: {
        parse: { dateInput: 'YYYY' },
        display: { dateInput: 'YYYY', monthYearLabel: 'YYYY', dateA11yLabel: 'LL', monthYearA11yLabel: 'YYYY' },
      },
    },
  ]
})
export class KitsUgelComponent implements OnInit {
  cformulario:number;
  dataUgel : ListSaveSalidaUgelKitsRequest[];
  date = new FormControl(new Date());
  displayedColumns: string[] = ['region', 'ugel','meta','avance','porcentaje'];

  constructor(private route: ActivatedRoute,
    public modalService : ModalService,
    private monitoreoService : MonitoreoService) {
    this.cformulario = 0;
    this.dataUgel = [];
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    this.cargarData();
  }
  cargarData() {
    let periodo = this.date.value.getFullYear();
    this.modalService.showModalLoader(true);
    this.monitoreoService.reporteKitsUGEL(periodo).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.code === 200){
        this.dataUgel = result.result;
      }
    });
  }

  getTotalMeta() {
    return this.dataUgel.map(t => t.cantidad_kits).reduce((acc, value) => acc + value, 0);
  }

  getTotalAvance() {
    return this.dataUgel.filter(t=>t.fecha_entrega !== null).map(t => t.cantidad_kits).reduce((acc, value) => acc + value, 0);
  }

  getTotalPorcentaje() {
    let total = this.dataUgel.map(t => t.cantidad_kits).reduce((acc, value) => acc + value, 0);
    let avance = this.dataUgel.filter(t=>t.fecha_entrega !== null).map(t => t.cantidad_kits).reduce((acc, value) => acc + value, 0);
    let porcentaje : number = Math.round((avance * 100) / total);
    return porcentaje.toString();
  }

  onYearSelected(date: Date, datepicker: any){
    const normalizedYear = date.getFullYear();
    this.date.setValue(new Date(normalizedYear, 12, 0));
    datepicker.close();
  }
}
