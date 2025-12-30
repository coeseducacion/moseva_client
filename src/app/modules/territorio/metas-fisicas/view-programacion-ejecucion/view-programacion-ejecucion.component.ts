import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { Location } from '@angular/common';

@Component({
  selector: 'app-view-programacion-ejecucion',
  templateUrl: './view-programacion-ejecucion.component.html',
  styleUrls: ['./view-programacion-ejecucion.component.css']
})
export class ViewProgramacionEjecucionComponent implements OnInit {
  codactividad : string;
  cmap : number;
  cperiodid : number;
  formularioId: Number;
  loading : boolean;

  constructor(private route: ActivatedRoute,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private toastr: ToastrService,
    private router: Router,
    private location: Location) {
      this.codactividad = "";
      this.formularioId = 0;
      this.cmap = 0;
      this.cperiodid = 0;
      this.loading = true;
    }

  ngOnInit(): void {
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['actividad']);
      if(formularioParms.split("_").length>1){
        this.codactividad = formularioParms.split("_")[0];
        this.cmap = Number(formularioParms.split("_")[1]);
        this.cperiodid = Number(formularioParms.split("_")[2]);
      } else {
        this.router.navigate(['./metas-fisicas/',this.formularioId]);
      }
    });
    this.loading = false;
  }

  programacion() {
    switch (this.codactividad){
      case '0':
        this.router.navigate(['./detalle-metas-fisicas/',this.cmap],{relativeTo:this.route});
        break;
      case '5005580':
        this.router.navigate(['./metas-fisicas/'+String(this.formularioId)+'/programacion-metas-fisicas/',this.cmap]);
        break;
      case '5005581':
        this.router.navigate(['./metas-fisicas/'+String(this.formularioId)+'/programado-campania-metas-fisicas/',this.cmap]);
        break;
      case '5005585':
        this.router.navigate(['./metas-fisicas/'+String(this.formularioId)+'/seguridad-metas-fisicas/',this.cmap]);
        break;
    }
  }
  ejecucion() {
    switch (this.codactividad){
      case '0':
        this.router.navigate(['./detalle-metas-fisicas/',this.cmap],{relativeTo:this.route}); 
        break;
      case '5005580':
        this.router.navigate(['./metas-fisicas/'+String(this.formularioId)+'/capacitacion-metas-fisicas/',this.cmap]);
        break;
      case '5005581':
        this.router.navigate(['./metas-fisicas/'+String(this.formularioId)+'/campania-metas-fisicas/',this.cmap.toString()+"_"+this.cperiodid.toString()]);
        break;
      case '5005585':
        this.router.navigate(['./metas-fisicas/'+String(this.formularioId)+'/ejecutado-seguridad-metas-fisicas/',this.cmap]);
        break;
    }
  }

  backForm() {
    this.location.back();
  }

}
