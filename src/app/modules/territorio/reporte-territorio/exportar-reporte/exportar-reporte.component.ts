import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ModalService } from 'src/app/services/modal/modal.service';
import { Location } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-exportar-reporte',
  templateUrl: './exportar-reporte.component.html',
  styleUrls: ['./exportar-reporte.component.css']
})
export class ExportarReporteComponent implements OnInit {
  cperiodo_trimestral : number;
  loading = true;
  formularioId: Number;
  step : number;
  resumen_ejecutivo : string;
  organizacion : string;
  formacion : string;
  seguridad : string;
  observacion : string;

  constructor(private route: ActivatedRoute,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private metasFisicasService : MetasFisicasService,
    private toastr: ToastrService,
    public modalService : ModalService,
    private router: Router,
    private location: Location) {
      this.cperiodo_trimestral = 0;
      this.formularioId = 0;
      this.step = 0;
      this.resumen_ejecutivo = "";
      this.organizacion = "";
      this.formacion = "";
      this.seguridad = "";
      this.observacion = "";
    }

  ngOnInit(): void {
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['cpertrim']);
      this.cperiodo_trimestral = Number(formularioParms);
    });
    this.cargarData();
  }
  cargarData() {
    let periodotrimestreid = this.cperiodo_trimestral;
    this.metasFisicasService.getResumenReporte(periodotrimestreid).subscribe(result => {
      this.resumen_ejecutivo = result.resumen;
      this.organizacion = result.organizacion;
      this.formacion = result.formacion;
      this.seguridad = result.seuridad;
      this.observacion = result.observacion;
      this.loading = false;
    });
  }
  setStep(index: number) {
    this.step = index;
  }
  exportReporte() {
    this.modalService.showModalLoader(true);
    let request = {
      resumen: this.resumen_ejecutivo,
      organizacion: "",
      formacion : "",
      seguridad : "",
      observacion : this.observacion,
      cperiodo_trimestral : this.cperiodo_trimestral
    }
    this.metasFisicasService.exportarReporteTrimestral(request).subscribe((blob:Blob) => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"ReporteTrimestral.pdf");
    });
  }
  backForm() {
    this.location.back();
  }

}
