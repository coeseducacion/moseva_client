import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-modulos-metas-fisicas',
  templateUrl: './modulos-metas-fisicas.component.html',
  styleUrls: ['./modulos-metas-fisicas.component.css']
})
export class ModulosMetasFisicasComponent implements OnInit {
  formularioId: Number;
  loading : boolean;

  constructor(private route: ActivatedRoute,
    private router: Router) {
    this.formularioId = 0;
    this.loading = true;
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.formularioId = Number(formularioParms);
    });
    this.loading = false;
  }

  programa() {
    this.router.navigate(['./metas-fisicas/'+String(this.formularioId)]);
  }
  acciones() {
    this.router.navigate(['./acciones-transversales/',+String(this.formularioId)]); 
  }
  reporte() {
    this.router.navigate(['./periodo-reporte/',+String(this.formularioId)]);
  }
}
