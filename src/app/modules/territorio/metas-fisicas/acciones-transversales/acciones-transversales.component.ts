import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ItemSelectAnioViewModel } from '../../viewmodels/item-select-anio.viewmodel';
import { ItemGridPeriodoViewModel } from '../../viewmodels/item-grid-periodo.viewmodel';
import { Location } from '@angular/common';
import { HomeViewComponentComponent } from '../../../home/home-view-component/home-view-component.component';

@Component({
  selector: 'app-acciones-transversales',
  templateUrl: './acciones-transversales.component.html',
  styleUrls: ['./acciones-transversales.component.css']
})
export class AccionesTransversalesComponent implements OnInit {
  formularioid:number;
  loading = true;
  selectedPeriodo:any = new Date().getFullYear();
  anios: ItemSelectAnioViewModel[] = [];
  periodos: ItemGridPeriodoViewModel[] = [];
  anioCerrado : boolean;
  titlePeriodo : string = "";

  constructor(private route: ActivatedRoute,
    private metasFisicasService : MetasFisicasService,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private router: Router,
    private location: Location) {
    this.formularioid = 0;
    this.loading = true;
    this.titlePeriodo = "";
    this.anioCerrado = false;
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.formularioid = Number(formularioParms);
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

  llenarMeta(cperiodo:number, periodo : string){
    this.titlePeriodo = periodo;
    this.homeViewComponentComponent.getTrimestre(periodo);
    this.router.navigate(['./detalle-metas-fisicas/',cperiodo],{relativeTo:this.route}); 
  }

  backForm() {
    this.location.back();
  }
}
