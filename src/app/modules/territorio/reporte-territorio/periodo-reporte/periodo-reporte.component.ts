import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { Location } from '@angular/common';
import { ItemSelectAnioViewModel } from '../../viewmodels/item-select-anio.viewmodel';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ItemGridPeriodoViewModel } from '../../viewmodels/item-grid-periodo.viewmodel';
import { saveAs } from 'file-saver';
import { ModalService } from 'src/app/services/modal/modal.service';

@Component({
  selector: 'app-periodo-reporte',
  templateUrl: './periodo-reporte.component.html',
  styleUrls: ['./periodo-reporte.component.css']
})
export class PeriodoReporteComponent implements OnInit {
  cformulario:number;
  loading = true;
  formularioId: Number;
  selectedPeriodo:any = new Date().getFullYear();
  periodoSelect:boolean;
  anios: ItemSelectAnioViewModel[] = [];
  periodos: ItemGridPeriodoViewModel[] = [];
  anioCerrado : boolean;

  constructor(private route: ActivatedRoute,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private metasFisicasService : MetasFisicasService,
    public modalService : ModalService,
    private router: Router,
    private location: Location
    ) {
    this.cformulario = 0;
    this.formularioId = 0;
    this.periodoSelect = false;
    this.anioCerrado = false;
  }

  ngOnInit(): void {
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    this.selectedPeriodo = new Date().getFullYear();
    this.cargarData();
  }

  cargarData() {
    this.metasFisicasService.listPeriodoAnual().subscribe(result => {
      if(result.length > 0) {
        this.anios = result;
        this.cargarPeriodos(this.selectedPeriodo);
      } else {
        this.loading = false;
      }
    });
  }

  cargarPeriodos(periodo : number) {
    let anioSelected : ItemSelectAnioViewModel[] = [];
    this.periodos = [];
    anioSelected = this.anios.filter(x=>x.periodo === periodo);
    if(anioSelected.length > 0) {
      this.anioCerrado = anioSelected[0].estado !== 1;
      this.metasFisicasService.listPeriodoTrimestral(periodo).subscribe(result => {
        this.loading = false;
        if(result.length > 0) {
          this.periodos = result;
        }
      });
    } else {
      this.loading = false;
    }
  }

  llenarMeta(cperiodo:number, periodo : string) {
    this.router.navigate(['./exportar-reporte/',cperiodo],{relativeTo:this.route});
  }

  backForm() {
    this.location.back();
  }

}
