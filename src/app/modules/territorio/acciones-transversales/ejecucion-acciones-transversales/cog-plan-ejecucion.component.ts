import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";

@Component({
    selector: 'app-cog-plan-ejecucion',
    templateUrl: './cog-plan-ejecucion.component.html',
    styleUrls: ['./cog-plan-ejecucion.component.css']
})
export class CogPlanEjecucionComponent implements OnInit {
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
    acciones() {
        this.router.navigate(['./acciones-transversales/',+String(this.formularioId)]); 
    }
}