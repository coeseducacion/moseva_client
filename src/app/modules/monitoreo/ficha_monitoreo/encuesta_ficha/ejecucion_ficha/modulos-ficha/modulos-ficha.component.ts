import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GetListFichas } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-ficha-monitoreo/request/list_fichas.request';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-modulos-ficha',
  templateUrl: './modulos-ficha.component.html',
  styleUrls: ['./modulos-ficha.component.css']
})
export class ModulosFichaComponent implements OnInit {
  loading = true;
  fichaId: Number;
  formularioId: Number;
  cformulario:number;
  estado:number;

  constructor(private route: ActivatedRoute,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private router: Router,
    private monitoreoService : MonitoreoService,
    private location: Location
  ) {
    this.cformulario = 0;
    this.fichaId = 0;
    this.formularioId = 0;
    this.estado = 0;
  }

  ngOnInit(): void {
    let fichaId:Number = 0;
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['fichaId']);
      fichaId = Number(formularioParms);
      this.fichaId = fichaId;
      
    });
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.cargarData();
  }

  cargarData() {
    let request = new GetListFichas();
    request.cusuario = 0;
    request.cperfil = 0;
    request.fechaini = "01/01/1900";
    request.fechafin = "01/01/1900";
    request.tipo = "R";
    this.monitoreoService.listFichas(request).subscribe(result => {
      let fichaResult : any = result.filter((x : any) => x.cficha == this.fichaId);
      if(fichaResult.length > 0) {
        this.estado = fichaResult[0].estado;
      }      
      this.loading = false;
    });
  }

  openListInstituciones() {
    if(this.estado === 0 ) {
      this.router.navigate(['lista-ficha-monitoreo/'+this.formularioId+'/lista-institucion-cerrado/',this.fichaId]);
    } else {
      this.router.navigate(['lista-ficha-monitoreo/'+this.formularioId+'/lista-institucion/',this.fichaId]);
    }
  }

  openListPlanes() {
    this.router.navigate(['lista-ficha-monitoreo/'+this.formularioId+'/documentos-ficha-monitoreo/',this.fichaId]);
  }

  backForm(){
    this.location.back();
  }
}
