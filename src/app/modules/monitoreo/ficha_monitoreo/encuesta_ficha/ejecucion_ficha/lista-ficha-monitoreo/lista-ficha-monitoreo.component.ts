import { Component, OnInit, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GetListFichas } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-ficha-monitoreo/request/list_fichas.request';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';

@Component({
  selector: 'app-lista-ficha-monitoreo',
  templateUrl: './lista-ficha-monitoreo.component.html',
  styleUrls: ['./lista-ficha-monitoreo.component.css']
})
export class ListaFichaMonitoreoComponent implements OnInit {
  loading = true;
  listFichas:any = [];
  cformulario:number;
 
  constructor(private monitoreoService : MonitoreoService,
    private route: ActivatedRoute,
    private router: Router) {
      this.cformulario = 0;
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    this.cargarData();
  }

  cargarData(){
    let request = new GetListFichas();
    request.cusuario = 0;
    request.cperfil = 0;
    request.fechaini = "01/01/1900";
    request.fechafin = "01/01/1900";
    request.tipo = "R";
    this.monitoreoService.listFichas(request).subscribe(result => {
      this.loading = false;
      this.listFichas = result;
    });
  }
  openListInstituciones(evt: any, fichaId:number, estado : number){
    // this.router.navigate(['./modulo-ficha-monitoreo/',fichaId],{relativeTo:this.route});
    if(estado === 0 ) {
      this.router.navigate(['lista-ficha-monitoreo/'+this.cformulario+'/lista-institucion-cerrado/',fichaId]);
    } else {
      this.router.navigate(['lista-ficha-monitoreo/'+this.cformulario+'/lista-institucion/',fichaId]);
    }
  }
  valorporcentaje(respondidas: number, total: number){
    let valor = (respondidas*100)/(total == 0 ? 1 : total);
    return valor.toString();
  }
}
