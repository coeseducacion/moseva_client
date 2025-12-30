import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ListParametroResponse } from 'src/app/agents/parametros/response/list-parametro.response';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-dashboard-priorizacion',
  templateUrl: './dashboard-priorizacion.component.html',
  styleUrls: ['./dashboard-priorizacion.component.css']
})
export class DashboardPriorizacionComponent implements OnInit {
  formularioId: Number;
  loading : boolean = true;
  listPriorizacion : any;
  listResumen : any;
  listTotal : any;
  selectIdPrio : string;
  selectPrio : any;
  dreList: ListParametroResponse[];

  constructor(private route: ActivatedRoute,
    private monitoreoService : MonitoreoService,
    private parametroService : ParametroService,
  public modalService : ModalService) {
    this.formularioId = 0;
    this.listPriorizacion = [];
    this.listResumen = [];
    this.listTotal = [];
    this.selectIdPrio = "0";
    this.selectPrio = [];
    this.dreList = [];
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.formularioId = Number(formularioParms);
    });
    let parametro = new GetParametroRequest();
        parametro.parametros = "DRE,";
        this.parametroService.listParametros(parametro).subscribe(result => {
          this.loading = false;
          this.dreList = result.filter(x=>x.dtipo == "DRE");
        });
    this.cargarData();
  }

  cargarData() {
    this.monitoreoService.listAllPriorizacion().subscribe(result => {
      this.loading = false;
      this.listPriorizacion = result;
    }, error => {
      this.loading = false;
    });
  }

  searchResumen() {
    this.selectPrio = this.listPriorizacion.find((x:any)=>x.cpriorizacion == this.selectIdPrio);
    this.modalService.showModalLoader(true);
    this.monitoreoService.listResumenPriorizacion(Number(this.selectIdPrio)).subscribe(result => {
      this.modalService.showModalLoader(false);
      this.listResumen = result.data;
      this.listTotal = result;
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }

  resumenFinalizados(dre : string) : any[] {
    const count = this.listResumen.filter((x:any)=>x.dre == dre && x.finalizado == 1).length;
    return count;
  }
  resumenSinFinalizar(dre : string) {
    const count = this.listResumen.filter((x:any)=>x.dre == dre && x.finalizado == 0).length;
    return count;
  }
  sumaTotal(dre : string) {
    const count = this.listResumen.filter((x:any)=>x.dre == dre).length;
    return count;
  }
  totalFinalizados() {
    const count = this.listResumen.filter((x:any)=> x.finalizado == 1).length;
    return count;
  }
  totalSinFinalizar() {
    const count = this.listResumen.filter((x:any)=> x.finalizado == 0).length;
    return count;
  }
  total() {
    const count = this.listResumen.length;
    return count;
  }
  estadoPriorizacion(dre : string) : string {
    const uniqueAges = [...new Set( this.listResumen.filter((x:any)=> x.dre == dre).map((obj:any) => obj.finalizado_ode))];
    let finalizar : number = Number(uniqueAges[0]);
    return finalizar === 1 ? "FINALIZADO" : "SIN FINALIZAR";
  }
  cantidadDreLE(dre : string) {
    const suma = this.listResumen.filter((x:any)=>x.dre == dre).reduce((acumulador:any, objeto:any) => acumulador + objeto.cant_codlocal, 0);
    return suma;
  }
  cantidadDreNE(dre : string) {
    const suma = this.listResumen.filter((x:any)=>x.dre == dre).reduce((acumulador:any, objeto:any) => acumulador + objeto.cant_codmodular, 0);
    return suma;
  }
  cantidadDreLETotal() {
    const suma = this.listResumen.reduce((acumulador:any, objeto:any) => acumulador + objeto.cant_codlocal, 0);
    return suma;
  }
  cantidadDreNETotal() {
    const suma = this.listResumen.reduce((acumulador:any, objeto:any) => acumulador + objeto.cant_codmodular, 0);
    return suma;
  }
  exportData() {
    this.modalService.showModalLoader(true);
  }
}
