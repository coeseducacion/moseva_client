import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { DateAdapter, MAT_DATE_FORMATS, NativeDateAdapter } from '@angular/material/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ModalService } from 'src/app/services/modal/modal.service';
import { SeguridadService } from 'src/app/services/seguridad/seguridad.service';
import { Chart } from 'chart.js';

class CustomDateAdapter extends NativeDateAdapter {
  format(date: Date): string {
    return `${date.getFullYear()}`;
  }
}

@Component({
  selector: 'app-avance-dispositivo',
  templateUrl: './avance-dispositivo.component.html',
  styleUrls: ['./avance-dispositivo.component.css'],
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
export class AvanceDispositivoComponent implements OnInit {
  cformulario:number;
  loading : boolean = true;
  date = new FormControl(new Date());
  public culminadaschart: any;
  public estadoregionactachart : any;
  public porcentajechart : any;

  constructor(private route: ActivatedRoute,
    private dispositivosService: SeguridadService,
    private toastr: ToastrService,
    public modalService : ModalService
  ) {
    this.cformulario = 0;
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    this.loading = false;
    this.cargarData(this.date.value.getFullYear());
  }

  cargarData(anio : number) {
    this.modalService.showModalLoader(true);
    this.dispositivosService.listReporteAvanceDispositivos(anio).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.codigo === 200) {
        this.cargaGraficoAvance(result.result);
        this.cargaGraficoRegion(result.result);
        this.cargaGraficoPorcentaje(result.result);
      } else {
        this.toastr.error(result.mensaje, 'Error');
      }
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }

  cargaGraficoPorcentaje(result : any) {
    let culminadoLt = result.filter((x:any)=>x.estado === 2);
    let tculminado : number = culminadoLt.length == 0 ? 0 : parseInt(((culminadoLt.length * 100) / result.length).toFixed(0));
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
          needleValue: tculminado,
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
    if(this.porcentajechart) this.porcentajechart.destroy()
    this.porcentajechart = new Chart("PorcentajeActa", {
      type: 'doughnut',
      data : data,
      plugins:[gaugeNeedle],
      options: {
        rotation: 270, // start angle in degrees
        circumference: 180, // sweep angle in degrees
      },
    });
  }

  cargaGraficoRegion(result : any) {
    const labelList : string[] = [];
    const dataList : number[] = [];
    let sininicioLt = result.filter((x:any)=>x.estado_archivo === 0 && x.estado === 0);
    let revisionLt = result.filter((x:any)=>x.estado_archivo === 2 || (x.estado === 1 && x.estado_archivo === 1));
    let culminadoLt = result.filter((x:any)=>x.estado === 2);
    
    labelList.push("Sin Inicio","En revision","Aprobados");
    dataList.push(sininicioLt.length === 0 ? "" : sininicioLt.length,revisionLt.length === 0 ? "" : revisionLt.length,culminadoLt.length === 0 ? "" : culminadoLt.length);
    const data = {
      labels: labelList,
      datasets: [
        {
          label: 'Actas',
          data: dataList,
          backgroundColor : ['rgba(231,76,60,0.48)','rgba(255,227,0,0.48)','rgba(26,187,156,0.48)']
        }
      ]
    }
    if(this.estadoregionactachart) this.estadoregionactachart.destroy()
    this.estadoregionactachart = new Chart("EstadoTotalActa", {
      type: 'pie',
      data : data,
      options: {
        responsive: true,
        plugins:{
          legend: {
            position: 'top',
          },
          datalabels:{
            display: true,
            anchor: 'end',
            align: 'center',
            font: {
              size: 12,
            }
          },
          title: {
            display: true,
            text: 'Estados Ficha'
          }
        }
      }
    });
  }

  cargaGraficoAvance(result : any) {
    const labelList : string[] = [];
    const pendienteList : string[] = [];
    const revisionList : string[] = [];
    const culminados : string[] = [];
    let sininicioLt = result.filter((x:any)=>x.estado_archivo === 0 && x.estado === 0);
    let revisionLt = result.filter((x:any)=>x.estado_archivo === 2 || (x.estado === 1 && x.estado_archivo === 1));
    let culminadoLt = result.filter((x:any)=>x.estado === 2);
    result.forEach((x:any)=>{
      if(labelList.indexOf(x.ugel) == -1){
        labelList.push(x.ugel);
      }
    });
    labelList.forEach(x=>{
      if(sininicioLt.filter((f:any)=>f.ugel === x).length > 0){
        pendienteList.push(sininicioLt.filter((f:any)=>f.ugel === x).length)
      } else {
        pendienteList.push("");
      }
      if(revisionLt.filter((f:any)=>f.ugel === x).length > 0){
        revisionList.push(revisionLt.filter((f:any)=>f.ugel === x).length)
      } else {
        revisionList.push("");
      }
      if(culminadoLt.filter((f:any)=>f.ugel === x).length > 0){
        culminados.push(culminadoLt.filter((f:any)=>f.ugel === x).length)
      } else {
        culminados.push("");
      }
    });
    const data = {
      labels: labelList,
      datasets:[{
        axis: 'y',
        label:'Sin Inicio',
        data: pendienteList,
        borderColor: 'rgba(231,76,60)',
        backgroundColor: 'rgba(231,76,60,0.48)',
        stack: 'combined',
        borderWidth: 2,
        fill: false,
        order: 1
      },
      {
        axis: 'y',
        label:'En revision',
        data: revisionList,
        borderColor: '#ffe300',
        backgroundColor: 'rgba(255,227,0,0.48)',
        stack: 'combined',
        borderWidth: 2,
        fill: false,
        order: 2
      },
      {
        axis: 'y',
        label:'Aprobados',
        data: culminados,
        borderColor: '#1ABB9C',
        backgroundColor: 'rgba(26,187,156,0.48)',
        stack: 'combined',
        borderWidth: 2,
        fill: false,
        order: 4
      }]
    }

    if(this.culminadaschart) this.culminadaschart.destroy()
      this.culminadaschart = new Chart("Culminadas", {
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
