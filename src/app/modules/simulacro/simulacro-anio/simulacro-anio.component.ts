import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: 'app-simulacro-anio',
  templateUrl: './simulacro-anio.component.html',
  styleUrls: ['./simulacro-anio.component.css']
})
export class SimulacroAnioComponent implements OnInit {
    loading = true;
    cformulario:number;

    constructor(private route: ActivatedRoute) {
        this.cformulario = 0;
    }

    ngOnInit(): void {
        this.route.params.subscribe(params =>{
            let formularioParms : string = String(params['formularioId']);
            this.cformulario = Number(formularioParms);
        });
        this.cargarData();
    }
    cargarData() {
    }
}