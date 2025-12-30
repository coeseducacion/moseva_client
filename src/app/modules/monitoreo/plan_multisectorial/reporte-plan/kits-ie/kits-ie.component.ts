import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { DateAdapter, MAT_DATE_FORMATS, NativeDateAdapter } from '@angular/material/core';
import { Chart } from 'chart.js/auto';
import { FormControl } from '@angular/forms';
import { ListSaveSalidaUgelKitsRequest } from 'src/app/agents/monitoreo/plan_multisectorial/mantenimiento/request/get_save_salida_ugel_kits.request';
class CustomDateAdapter extends NativeDateAdapter {
  format(date: Date): string {
    return `${date.getFullYear()}`;
  }
}
@Component({
  selector: 'app-kits-ie',
  templateUrl: './kits-ie.component.html',
  styleUrls: ['./kits-ie.component.css'],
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
export class KitsIeComponent implements OnInit {
  cformulario:number;
  date = new FormControl(new Date());
  dataActasIE : any[] = [];
  public chart: any;
  public porcentajeKits : any;
  public avanceregion : any;
  totalKits : number;
  totalKitsRep : number;
  totalInsti : number;
  totalInstiRep : number;
  listUGEL : any[] = [];

  constructor(private route: ActivatedRoute,
    public modalService : ModalService,
    private monitoreoService : MonitoreoService) {
    this.cformulario = 0;
    this.totalKits = 0;
    this.totalKitsRep = 0;
    this.totalInsti = 0;
    this.totalInstiRep = 0;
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
    this.monitoreoService.reporteKitsIE(periodo).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.code === 200){
        const datoResult : any[] = result.result;
        this.dataActasIE = datoResult.filter(x=>x.tipo === 1);
        this.porcentajeTotal(datoResult.filter(x=>x.tipo === 1));
        this.dashboard(datoResult.filter(x=>x.tipo === 1));
        this.avanceRegion(datoResult.filter(x=>x.tipo === 3));
        this.listUGEL = datoResult.filter(x=>x.tipo === 2);
      }
    });
  }

  dashboard(dataArray:any[]) {
    let porc_sub, porc_obs, porc_sinsub;
    dataArray.forEach(x=>{
      this.totalKits = x.columna10;
      this.totalKitsRep = x.columna8;
      this.totalInsti = x.columna1;
      this.totalInstiRep = x.columna2;
      porc_sub = x.columna3 === 0 ? "" : x.columna3.toString();
      porc_obs = x.columna5 === 0 ? "" : x.columna5.toString();
      porc_sinsub = x.columna7 === 0 ? "" : x.columna7.toString();
    });
    const data = {
      labels: [
        "% Subidos",
        "% Observados",
        "% Sin subir"
      ],
      datasets: [{
        label: 'Actas',
        data: [porc_sub, porc_obs, porc_sinsub],
        backgroundColor: [
          '#3498DB',
          '#1ABB9C',
          '#E74C3C'
        ],
        hoverOffset: 4
      }]
    };
    if(this.chart) this.chart.destroy()
    this.chart = new Chart("MyChart", {
      type: 'doughnut',
      data: data,
    });
  }
  porcentajeTotal(dataArray:any[]) {
    let totalKits = 0;
    dataArray.forEach(x=>{
      totalKits = x.columna3;
    });
    const data = {
      labels: ["Bajo","Medio","Bueno"],
      datasets: [
        {
          label: 'porciento',
          data: [30, 70, 100],
          backgroundColor: [
            "rgba(255, 26, 104, 0.8)",
            "rgba(255, 206, 86, 0.8)",
            "rgba(75, 192, 192, 0.8)",
          ],
          needleValue: totalKits,
          borderColor: "white",
          borderWidth: 2,
          cutout: "95%",
          circumference: 180,
          rotation: 270,
          borderRadius: 5,
        }
      ]
    }
    const gaugeNeedle = {
      id: "gaugeNeedle",
      datalabels:{
        display: false
      },
      afterDatasetDraw(chart:any) {
        const {
          ctx,
          config,
          data,
          chartArea: { top, right, bottom, left, width, height },
        } = chart;
        ctx.save();
        const needleValue = data.datasets[0].needleValue;
        const dataTotal = data.datasets[0].data.reduce((a:any, b:any) => a + b, 0);
        if (needleValue <= 200) {
          var angle = Math.PI + (1 / 100) * needleValue * Math.PI;
        } else if (needleValue <= 20000) {
          var angle =
            Math.PI +
            (1 / 100) * 100 * Math.PI +
            ((1 / 100) * needleValue * Math.PI * 70) / 10000;
        } else if (needleValue <= 2000000) {
          var angle =
            Math.PI +
            (1 / 100) * 100 * Math.PI +
            ((1 / 100) * 10000 * Math.PI * 70) / 10000 +
            ((1 / 100) * needleValue * Math.PI * 30) / 1000000;
        } else {
          var angle = 0;
        }
    
        const cx = width / 2;
        const cy = chart._metasets[0].data[0].y;
    
        //needle
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(0, -2);
        ctx.lineTo(height - ctx.canvas.offsetTop - 160, 0); // change 160 value if the needle size gets changed
        ctx.lineTo(0, 2);
        ctx.fillStyle = "#444";
        ctx.fill();
        //needle dot
        ctx.translate(-cx, -cy);
        ctx.beginPath();
        ctx.arc(cx, cy, 5, 0, 10);
        ctx.fill();
        ctx.restore();
    
        //text
        ctx.font = "20px Ubuntu";
        ctx.fillStyle = "#444";
        ctx.fillText(needleValue + " %", cx, cy + 50);
        ctx.font = "10px Ubuntu";
        ctx.fillText(0, 5, cy + 20);
        ctx.fillText("0 - 30", cx - 255, 420); // change values if the position gets changed
        ctx.fillText("30 - 70", cx - 200, 220); // change values if the position gets changed
        ctx.textAlign = "center";
        ctx.restore();
      },
    }
    if(this.porcentajeKits) this.porcentajeKits.destroy()
    this.porcentajeKits = new Chart("KitsPorcentaje", {
      type: 'doughnut',
      data : data,
      plugins:[gaugeNeedle],
      options: {
        rotation: 270, // start angle in degrees
        circumference: 180, // sweep angle in degrees
      },
    });
  }
  avanceRegion(dataArray:any[]) {
    const labelList : string[] = [];
    const entregadosList : string[] = [];
    const pendientesList : string[] = [];
    dataArray.forEach(x=> {
      if(labelList.indexOf(x.columna11) == -1){
        labelList.push(x.columna11);
      }
      entregadosList.push(x.columna4 === "0" ? "" : x.columna4);
      let restante = parseInt(x.columna5) - parseInt(x.columna4);
      pendientesList.push(restante === 0 ? "" : restante.toString());
    });
    const data = {
      labels: labelList,
      datasets:[{
        axis: 'y',
        label:'Entregados',
        data: entregadosList,
        borderColor: 'rgba(52,152,219)',
        backgroundColor: 'rgba(52,152,219,0.48)',
        stack: 'combined',
        borderWidth: 2,
        fill: false,
        order: 1
      },
      {
        axis: 'y',
        label:'Sin Subir',
        data: pendientesList,
        borderColor: 'rgba(231,76,60)',
        backgroundColor: 'rgba(231,76,60,0.48)',
        stack: 'combined',
        borderWidth: 2,
        fill: false,
        order: 2
      }]
    }
    if(this.avanceregion) this.avanceregion.destroy()
    this.avanceregion = new Chart("AvanceRegion", {
      type: 'bar',
      data : data,
      options: {
        responsive: true,
        indexAxis: 'y',
        plugins:{
          datalabels:{
            display: true,
            anchor: 'center',
            align: 'center',
            font: {
              size: 12,
            }
          },
          legend:{
            display:true,
            position: 'top',
          },
        }
      }
    });
  }

  onYearSelected(date: Date, datepicker: any){
    const normalizedYear = date.getFullYear();
    this.date.setValue(new Date(normalizedYear, 12, 0));
    datepicker.close();
  }

}
