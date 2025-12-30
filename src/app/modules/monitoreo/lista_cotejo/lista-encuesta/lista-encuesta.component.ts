import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';

@Component({
  selector: 'app-lista-encuesta',
  templateUrl: './lista-encuesta.component.html',
  styleUrls: ['./lista-encuesta.component.css']
})
export class ListaEncuestaComponent implements OnInit {
  loading = true;
  formularioId: Number;
  listEncuesta : any;

  constructor(private monitoreoService : MonitoreoService, private route: ActivatedRoute,
    private router: Router
  ) {
    this.formularioId = 0;
    this.listEncuesta = [];
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.formularioId = Number(formularioParms);
    });
    this.cargarData();
  }
  cargarData(){
    let request = {"periodo" : new Date().getFullYear()};
    this.monitoreoService.listEncuestas(request).subscribe(result => {
      this.loading = false;
      this.listEncuesta = result;
    });
  }

  openListInstituciones(evt: any, encuestaId:number, estado : number){
    this.router.navigate(['./lista-cotejo/',encuestaId],{relativeTo:this.route});
  }

}
