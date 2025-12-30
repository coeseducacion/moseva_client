import { Component, OnInit, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GetListFichas } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-ficha-monitoreo/request/list_fichas.request';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { GetPermisoRequest } from 'src/app/agents/parametros/request/get-permiso.request';
import { ListParametroResponse } from 'src/app/agents/parametros/response/list-parametro.response';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { FormControl } from '@angular/forms';
import { ListPerfil } from 'src/app/agents/security/response/authenticateuser.response';
import { GetReporteFichaRequest } from 'src/app/agents/monitoreo/plan_multisectorial/reporte-multisectorial/request/get_reporte_ficha.request';
import { ModalService } from 'src/app/services/modal/modal.service';
import { Chart } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { saveAs } from 'file-saver';
import { AppConstants } from 'src/app/shared/app.constants';

Chart.register(ChartDataLabels);

@Component({
  selector: 'app-ficha-avance',
  templateUrl: './ficha-avance.component.html',
  styleUrls: ['./ficha-avance.component.css']
})
export class FichaAvanceComponent implements OnInit {
  formularioId: Number;
  regionList: ListParametroResponse[];
  dreList: ListParametroResponse[];
  agregar: number;
  consultar: number;
  eliminar: number;
  modificar: number;
  exportar: number;
  loading = true;
  listFichas:any = [];
  periodo : number= new Date().getFullYear();
  ugel = new FormControl('0');
  selectPerfil : string = "";
  selectFicha : number = this.periodo;
  selectDre : string = "0";
  selectUgel : number = 0;
  dreGeneral: ListParametroResponse[] = [];
  listOne : any[]=[];
  listTwo : any[]=[];
  listThree : any[]=[];
  listFour : any[]=[];
  listFive : any[]=[];
  perfilMacro : string;
  perfilAdmin : string;
  perfilMonitor : string;
  perfilMonitorOdeg : string;
  public culminadaschart: any;
  public estadofichachart: any;
  public estadototalfichachart: any;
  public estadoporcfichachart: any;
  public estadodreporcfichachart: any;

  constructor(private route: ActivatedRoute,
    private parametroService : ParametroService,
    private monitoreoService : MonitoreoService,
    public modalService : ModalService) {
    this.formularioId = 0;
    this.regionList = [];
    this.dreList = [];
    this.agregar = 0;
    this.consultar = 0;
    this.eliminar = 0;
    this.modificar = 0;
    this.exportar = 0;
    this.perfilMacro = AppConstants.RolesPlataform.Macro;
    this.perfilAdmin = AppConstants.RolesPlataform.Admin;
    this.perfilMonitor = AppConstants.RolesPlataform.Monitor;
    this.perfilMonitorOdeg = AppConstants.RolesPlataform.MonOdeg;
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      let formularioParms : string = String(params['formularioId']);
      this.formularioId = Number(formularioParms);
    });
    let parametro = new GetParametroRequest();
    parametro.parametros = "DRE";
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.regionList = result.filter(x=>x.dtipo == "REGION");
      this.dreList = result.filter(x=>x.dtipo == "DRE");
      this.dreGeneral = result.filter(x=>x.dtipo == "DRE");
    });
    this.parametroService.listPerfil().subscribe(result => {
      const perfilV = result.find(c=>c.estado === 1);
      if(perfilV != null) {
        this.selectPerfil = perfilV?.sperfil??"";
      }
    });
    let requestPermiso = new GetPermisoRequest;
    requestPermiso.caplicativo = 1;
    requestPermiso.cperfil = 0;
    requestPermiso.formulario = "ReporteFicha";
    this.parametroService.listPermisos(requestPermiso).subscribe(result => {
      result.forEach(x=>{
        this.agregar = x.iagregar;
        this.consultar = x.iconsultar;
        this.eliminar = x.ieliminar;
        this.modificar = x.imodificar;
        this.exportar = x.iexportar;  
      });
    });
    let request = new GetListFichas();
    request.cusuario = 0;
    request.cperfil = 0;
    request.fechaini = "01/01/1900";
    request.fechafin = "01/01/2100";
    request.tipo = "A";
    this.monitoreoService.listFichas(request).subscribe(result => {
      this.loading = false;
      this.listFichas = result;
      this.listFichas = this.listFichas.filter((x:any)=>x.periodo > 2019);
      let listfichaId = this.listFichas.filter((x:any)=>x.periodo === this.periodo);
      if(listfichaId.length > 0) {
        this.selectFicha = listfichaId[0].cficha;
        this.cargarData(true);
      }
    });
  }

  cargarData(loading : boolean) {
    this.modalService.showModalLoader(loading);
    let request = new GetReporteFichaRequest();
    request.cficha = this.selectFicha;
    request.cperfilvista = 0;
    request.cmacro = 0;
    request.cregion = 0;
    request.cdre = Number(this.selectDre);
    request.cugel = this.selectUgel;
    this.monitoreoService.reporteFichas(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.code === 200) {
        let listResult : any[] = [];
        listResult = result.result;
        this.listOne = listResult.filter(x=>x.tipo === 1);
        this.listTwo = listResult.filter(x=>x.tipo === 2);
        this.listThree = listResult.filter(x=>x.tipo === 3);
        this.listFour = listResult.filter(x=>x.tipo === 4);
        this.listFive = listResult.filter(x=>x.tipo === 5);
        // this.cargagraficosUGEL(this.listTwo);
        this.cargagraficoEstadoUgel(this.listFive);
        this.cargagraficosPorcentajeUGEL(this.listFive);
        this.cargagraficoEstadoTotalUgel(this.listFour);
        let total : number = 0, culminado : number = 0;
        this.listOne.forEach(x=>{
          total += x.cantidad
        });
        this.listFive.filter(x=>x.nombre === "3").forEach(x=>{
          culminado += x.cantidad;
        });
        let totalPorcentaje : number = total == 0 ? 0 : parseInt(((culminado * 100) / total).toFixed(0));
        this.cargagraficoEstadoPorcUgel(totalPorcentaje);
      }
    });
  }

  downloadFile() {
    this.modalService.showModalLoader(true);
    this.monitoreoService.exportarDatosGeneralesFicha(this.selectFicha).subscribe((blob:Blob) => {
      saveAs(blob,"FichaMonitoreo");
      this.modalService.showModalLoader(false);
    });
  }
  downloadDataFila() {
    this.modalService.showModalLoader(true);
    this.monitoreoService.exportarDatosGeneralesFilaFicha(this.selectFicha).subscribe((blob:Blob) => {
      saveAs(blob,"FichaMonitoreo");
      this.modalService.showModalLoader(false);
    });
  }

  cargagraficosUGEL(regiones : any[]) {
    const dataList : number[] = [];
    const labelList : string[] = [];
    let name : string = "";
    regiones.forEach(x=>{
      dataList.push(x.cantidad);
      labelList.push(x.descripcion)
      name = x.nombre;
    });
    const data = {
      labels: labelList,
      datasets:[{
        axis: 'y',
        label:'Fichas respondidas ' + name,
        data: dataList,
        borderColor: 'rgba(231,76,60)',
        backgroundColor: 'rgba(231,76,60,0.58)',
        stack: 'combined',
        borderWidth: 2,
        fill: false,
        order: 1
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
          legend:{
            display:true,
            position: 'top',
            labels: {
              color: 'rgb(255, 99, 132)'
          }
          }
        }
      }
    });
  }
  cargagraficosPorcentajeUGEL(regiones : any[]) {
    const culminados : string[] = [];
    const labelList : string[] = [];
    let culminadoLt = regiones.filter(x=>x.nombre === "3");
    regiones.forEach(x=>{
      if(labelList.indexOf(x.descripcion) == -1){
        labelList.push(x.descripcion);
      }
    });
    labelList.forEach(x=>{
      if(culminadoLt.filter(f=>f.descripcion === x).length > 0) {
        if(this.listOne.filter(f=>f.descripcion===x).length > 0) {
          let total : number = this.listOne.filter(f=>f.descripcion===x)[0].cantidad;
          let cantidad : number = culminadoLt.filter(f=>f.descripcion === x)[0].cantidad;
          let porcentaje = ((cantidad * 100) / total).toFixed(0);
          culminados.push(porcentaje);
        }
      } else {
        culminados.push("");
      }
    });
    const data = {
      labels: labelList,
      datasets:[{
        axis: 'y',
        label:'Fichas respondidas % ',
        data: culminados,
        borderColor: 'rgba(38,185,154)',
        backgroundColor: 'rgba(38,185,154,0.48)',
        borderWidth: 2,
        fill: false,
      }]
    }
    if(this.estadodreporcfichachart) this.estadodreporcfichachart.destroy()
    this.estadodreporcfichachart = new Chart("EstadoFichaPorcentaje", {
      type: 'bar',
      data : data,
      options: {
        responsive: true,
        indexAxis: 'y',
        plugins:{
          legend:{
            display:true,
            position: 'top',
            labels: {
              color: 'rgba(38,185,154)'
          }
          }
        }
      }
    });
  }
  cargagraficoEstadoUgel(listEstadoUgel : any[]) {
    const labelList : string[] = [];
    const sininicioList : string[] = [];
    const pendientesList : string[] = [];
    const pendaprobacionList : string[] = [];
    const culminados : string[] = [];
    let sininicioLt = listEstadoUgel.filter(x=>x.nombre === "0");
    let pendienteLt = listEstadoUgel.filter(x=>x.nombre === "1");
    let pendaprobLt = listEstadoUgel.filter(x=>x.nombre === "2");
    let culminadoLt = listEstadoUgel.filter(x=>x.nombre === "3");
    listEstadoUgel.forEach(x=>{
      if(labelList.indexOf(x.descripcion) == -1){
        labelList.push(x.descripcion);
      }
    });
    labelList.forEach(x=>{
      if(sininicioLt.filter(f=>f.descripcion === x).length > 0){
        sininicioList.push(sininicioLt.filter(f=>f.descripcion === x)[0].cantidad)
      } else {
        sininicioList.push("");
      }
      if(pendienteLt.filter(f=>f.descripcion === x).length > 0){
        pendientesList.push(pendienteLt.filter(f=>f.descripcion === x)[0].cantidad)
      } else {
        pendientesList.push("");
      }
      if(pendaprobLt.filter(f=>f.descripcion === x).length > 0){
        pendaprobacionList.push(pendaprobLt.filter(f=>f.descripcion === x)[0].cantidad)
      } else {
        pendaprobacionList.push("");
      }
      if(culminadoLt.filter(f=>f.descripcion === x).length > 0){
        culminados.push(culminadoLt.filter(f=>f.descripcion === x)[0].cantidad)
      } else {
        culminados.push("");
      }

    });
    const data = {
      labels: labelList,
      datasets:[{
        axis: 'y',
        label:'Sin Inicio',
        data: sininicioList,
        borderColor: 'rgba(231,76,60)',
        backgroundColor: 'rgba(231,76,60,0.48)',
        stack: 'combined',
        borderWidth: 2,
        fill: false,
        order: 1
      },
      {
        axis: 'y',
        label:'En proceso',
        data: pendientesList,
        borderColor: 'rgba(243,156,18)',
        backgroundColor: 'rgba(243,156,18,0.48)',
        stack: 'combined',
        borderWidth: 2,
        fill: false,
        order: 2
      },
      {
        axis: 'y',
        label:'Pendiente de Aprobación',
        data: pendaprobacionList,
        borderColor: 'rgba(52,152,219)',
        backgroundColor: 'rgba(52,152,219,0.48)',
        stack: 'combined',
        borderWidth: 2,
        fill: false,
        order: 3
      },
      {
        axis: 'y',
        label:'Culminados',
        data: culminados,
        borderColor: 'rgba(38,185,154)',
        backgroundColor: 'rgba(38,185,154,0.48)',
        stack: 'combined',
        borderWidth: 2,
        fill: false,
        order: 4
      }]
    }
    if(this.estadofichachart) this.estadofichachart.destroy()
    this.estadofichachart = new Chart("EstadoFicha", {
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
  cargagraficoEstadoTotalUgel(listEstadoTotal : any[]){
    const labelList : string[] = [];
    const dataList : number[] = [];
    listEstadoTotal.forEach(x=>{
      if(labelList.indexOf(x.descripcion) == -1){
        labelList.push(x.descripcion);
      }
      dataList.push(x.cantidad);
    });
    const data = {
      labels: labelList,
      datasets: [
        {
          label: 'Fichas',
          data: dataList
        }
      ]
    }
    if(this.estadototalfichachart) this.estadototalfichachart.destroy()
    this.estadototalfichachart = new Chart("EstadoTotalFicha", {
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
  cargagraficoEstadoPorcUgel(tculminado : number){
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
    if(this.estadoporcfichachart) this.estadoporcfichachart.destroy()
    this.estadoporcfichachart = new Chart("EstadoPorcentajeFicha", {
      type: 'doughnut',
      data : data,
      plugins:[gaugeNeedle],
      options: {
        rotation: 270, // start angle in degrees
        circumference: 180, // sweep angle in degrees
      },
    });
  }

  countfunction(i : number) {
    return i;
  }

}
