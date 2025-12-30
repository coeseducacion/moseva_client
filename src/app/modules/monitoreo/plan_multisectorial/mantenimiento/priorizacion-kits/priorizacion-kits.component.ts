import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';

@Component({
  selector: 'app-priorizacion-kits',
  templateUrl: './priorizacion-kits.component.html',
  styleUrls: ['./priorizacion-kits.component.css']
})
export class PriorizacionKitsComponent implements OnInit {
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
  }

}
