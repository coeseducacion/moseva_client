import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { saveAs } from 'file-saver';
import { GetListFichas } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-ficha-monitoreo/request/list_fichas.request';

@Component({
  selector: 'app-revision-priorizacion',
  templateUrl: './revision-priorizacion.component.html',
  styleUrls: ['./revision-priorizacion.component.css']
})
export class RevisionPriorizacionComponent implements OnInit {
  formularioId: Number;
  loading = true;
  cantidad_local : number;
  cantidad_modular : number;
  cantidad_director : number;
  cantidad_capacitado : number;
  cantidad_dispositivos : number;
  data : any;
  selectFicha : number;
  estadoPrio : number;
  periodo : number= new Date().getFullYear();
  selectPrio : string = "0";
  listPriorizacion : any[];
  listTableUgel : any[];
  finalizado : number;

  constructor(private route: ActivatedRoute,
    private monitoreoService : MonitoreoService,
    public modalService : ModalService,
    private toastr: ToastrService,
    private homeViewComponentComponent:HomeViewComponentComponent) {
      this.cantidad_local = 0;
      this.cantidad_modular = 0;
      this.cantidad_director = 0;
      this.cantidad_capacitado = 0;
      this.cantidad_dispositivos = 0;
      this.formularioId = 0;
      this.selectFicha = 0;
      this.estadoPrio = 0;
      this.listPriorizacion = [];
      this.listTableUgel = [];
      this.finalizado = 0;
  }

  ngOnInit(): void {
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.formularioId = Number(formularioParms);
    });
    this.cargarData();
  }

  cargarData() {
    this.monitoreoService.listAllPriorizacion().subscribe(result => {
      this.loading = false;
      this.listPriorizacion = result;
    });
  }

  cargarPriorizado() {
    this.modalService.showModalLoader(true);
    this.monitoreoService.listIeDRE(Number(this.selectPrio),0).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.code === 200) {
        this.listTableUgel = result.data;
        this.cantidad_local = result.cant_codlocal;
        this.cantidad_modular = result.cant_codmodular;
        this.finalizado = result.finalizado_ode;
        this.cantidad_dispositivos =result.cant_codlocal;
      }
    }, error =>{
      this.modalService.showModalLoader(false);
    });
  }

  exportExcelDre() {
    this.modalService.showModalLoader(true);
    this.monitoreoService.downloadListIEUGEL(Number(this.selectPrio), 0, this.finalizado).subscribe((blob:Blob) => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"DescargaListaIE");
    });
  }

  exportarExcel() {
    this.modalService.showModalLoader(true);
    this.monitoreoService.exportarPriorizacionExcel(this.selectFicha).subscribe(blob => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"ReportePriorizacion");
    });
  }

  exportarPDF() {
    this.modalService.showModalLoader(true);
    this.monitoreoService.exportarPriorizacion(this.selectPrio).subscribe(blob => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"ReportePriorizacion.pdf");
    });
  }

  exportaDisporPDF() {
    this.modalService.showModalLoader(true);
    this.monitoreoService.exportarPriorizacionDispositivo(this.selectFicha).subscribe(blob => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"ReportePriorizacion.pdf");
    });
  }

  finalizarPrio() {
    this.modalService.showModalLoader(true);
    let request = {
      "cpriorizacion_conf" : this.selectFicha,
      "meta" : 0,
      "opc" : "S"
    }
    this.monitoreoService.saveMetaPriorizacion(request).subscribe(result => {
      if(result.codigo === 0) {
        this.toastr.info(result.mensaje, 'Información');
      } else {
        this.cargarPriorizado();
        this.toastr.success("Se validó la priorización correctamente", 'Exitoso');
      }
      this.modalService.showModalLoader(false);
    });    
  }

  finalizarDispo() {
    this.modalService.showModalLoader(true);
    let request = {
      "cpriorizacion_conf" : this.selectFicha,
      "meta" : 0,
      "opc" : "P"
    }
    this.monitoreoService.saveMetaPriorizacion(request).subscribe(result => {
      if(result.codigo === 0) {
        this.toastr.info(result.mensaje, 'Información');
      } else {
        this.cargarPriorizado();
        this.toastr.success("Se validó la priorización de dispositivos correctamente", 'Exitoso');
      }
      this.modalService.showModalLoader(false);
    });
  }

}
