import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GetListFichas } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-ficha-monitoreo/request/list_fichas.request';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { ItemSelectAnioViewModel } from 'src/app/modules/territorio/viewmodels/item-select-anio.viewmodel';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';

@Component({
  selector: 'app-lista-priorizacion',
  templateUrl: './lista-priorizacion.component.html',
  styleUrls: ['./lista-priorizacion.component.css']
})
export class ListaPriorizacionComponent implements OnInit {
  loading = true;
  formularioId: Number;
  periodoSelect:boolean;
  anios: ItemSelectAnioViewModel[] = [];
  listFichas:any = [];

  constructor(private route: ActivatedRoute,
    private router: Router,
    private monitoreoService : MonitoreoService,
    private homeViewComponentComponent:HomeViewComponentComponent) {
      this.formularioId = 0;
      this.periodoSelect = false;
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
    this.monitoreoService.listPriorizacionGeneralUgel().subscribe(result => {
      this.loading = false;
      this.listFichas = result;
    },
    error => {
      this.loading = false;
    });
  }

  calculateProgress(item: any): number {
    const percentage = (item.total * 100) / (item.respondidas === 0 ? 1 : item.respondidas);
    return percentage === 0 ? 1 : percentage;
  }

  calculatePercentage(item: any): number {
    return (item.total * 100) / (item.respondidas === 0 ? 1 : item.respondidas);
  }

  calculateResponseRate(item: any): number {
    const rate = (item.respondidas * 100) / (item.total === 0 ? 1 : item.total);
    return rate === 0 ? 1 : rate;
  }

  getProgressTooltip(item: any): string {
    return `Progreso: ${item.respondidas} de ${item.total} completados (${this.calculateResponseRate(item).toFixed(1)}%)`;
  }

  getCardClass(item: any): string {
    if (item.estado === 1) return 'open';
    if (item.exportar === 1) return 'export';
    return 'closed';
  }

  openListInstituciones(evt: any, cpriorizacion_config:number, estado : number){
    this.router.navigate(['./priorizacion-general/',cpriorizacion_config],{relativeTo:this.route});
  }

  valorporcentaje(respondidas: number, total: number){
    let valor = (respondidas*100)/(total == 0 ? 1 : total);
    return valor.toString();
  }

}
