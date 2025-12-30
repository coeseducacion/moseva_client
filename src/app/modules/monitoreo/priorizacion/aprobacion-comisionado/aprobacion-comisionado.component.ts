import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ListParametroResponse } from 'src/app/agents/parametros/response/list-parametro.response';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-aprobacion-comisionado',
  templateUrl: './aprobacion-comisionado.component.html',
  styleUrls: ['./aprobacion-comisionado.component.css']
})
export class AprobacionComisionadoComponent implements OnInit {
  formularioId: Number;
  loading : boolean = true;
  selectDre : string = "0";
  selectUgel : string = "0";
  selectPrio : string = "0";
  dreList: ListParametroResponse[];
  ugelList: ListParametroResponse[];
  ugelListRefresh: ListParametroResponse[];
  cantidad_local : number;
  cantidad_modular : number;
  listPriorizacion : any[];
  listTableUgel : any[];
  finalizado : number;

  constructor(private route: ActivatedRoute,
    private parametroService : ParametroService,
    private monitoreoService : MonitoreoService,
    public modalService : ModalService,
    private toastr: ToastrService
  ) {
    this.formularioId = 0;
    this.dreList = [];
    this.ugelList = [];
    this.ugelListRefresh = [];
    this.cantidad_local = 0;
    this.cantidad_modular = 0;
    this.listPriorizacion = [];
    this.listTableUgel = [];
    this.finalizado = 0;
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.formularioId = Number(formularioParms);
    });
    let parametro = new GetParametroRequest();
    parametro.parametros = "DRE,UGEL";
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.loading = false;
      this.dreList = result.filter(x=>x.dtipo == "DRE");
      this.ugelList = result.filter(x=>x.dtipo == "UGEL");
    });
    this.monitoreoService.listAllPriorizacion().subscribe(result => {
      this.loading = false;
      this.listPriorizacion = result;
    });
  }

  exportData() {
    this.modalService.showModalLoader(true);
    this.monitoreoService.downloadListIEUGEL(Number(this.selectPrio), Number(this.selectDre), this.finalizado).subscribe((blob:Blob) => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"DescargaListaIE");
    });
  }

  cleanDre() {
    this.selectDre = "0";
    this.listTableUgel = [];
  }

  validateRegion() {
    this.modalService.showModalLoader(true);
    let request = {
      "cpriorizacion_conf" : this.selectPrio,
      "meta" : this.selectDre,
      "opc" : "S"
    }
    this.monitoreoService.saveMetaPriorizacion(request).subscribe(result => {
      if(result.codigo === 0) {
        this.toastr.info(result.mensaje, 'Información');
      } else {
        this.findDataUgel();
        this.toastr.success("Se validó la priorización correctamente", 'Exitoso');
      }
      this.modalService.showModalLoader(false);
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }

  findDataUgel() {
    this.modalService.showModalLoader(true);
    this.monitoreoService.listIeDRE(Number(this.selectPrio),Number(this.selectDre)).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.code === 200) {
        this.listTableUgel = result.data;
        this.cantidad_local = result.cant_codlocal;
        this.cantidad_modular = result.cant_codmodular;
        this.finalizado = result.finalizado_ode;
      }
    }, error =>{
      this.modalService.showModalLoader(false);
    });
  }

}
