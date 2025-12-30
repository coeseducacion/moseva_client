import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Location } from '@angular/common';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ItemSelectAnioViewModel } from '../../viewmodels/item-select-anio.viewmodel';
import { ItemGridPeriodoViewModel } from '../../viewmodels/item-grid-periodo.viewmodel';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-reporte-informe',
  templateUrl: './reporte-informe.component.html',
  styleUrls: ['./reporte-informe.component.css']
})
export class ReporteInformeComponent implements OnInit {
  cformulario:number;
  formularioId: Number;
  loading = true;
  periodoSelect:boolean;
  selectedAnio:any = new Date().getFullYear();
  anios: ItemSelectAnioViewModel[] = [];

  constructor(private route: ActivatedRoute,
    private location: Location,
    private toastr: ToastrService,
    public modalService : ModalService,
    private metasFisicasService : MetasFisicasService,
    private homeViewComponentComponent:HomeViewComponentComponent) { 
    this.cformulario = 0;
    this.formularioId = 0;
    this.periodoSelect = false;
  }

  ngOnInit(): void {
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    this.selectedAnio = new Date().getFullYear();
    this.cargarData();
  }
  cargarData() {
    this.metasFisicasService.listPeriodoAnual().subscribe(result => {
      if(result.length > 0) {
        this.anios = result;
      }
      this.loading = false;
    });
  }

}
