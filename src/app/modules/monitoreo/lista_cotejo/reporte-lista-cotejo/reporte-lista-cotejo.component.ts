import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ItemSelectAnioViewModel } from 'src/app/modules/territorio/viewmodels/item-select-anio.viewmodel';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { forkJoin } from 'rxjs';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ModalService } from 'src/app/services/modal/modal.service';

@Component({
  selector: 'app-reporte-lista-cotejo',
  templateUrl: './reporte-lista-cotejo.component.html',
  styleUrls: ['./reporte-lista-cotejo.component.css']
})
export class ReporteListaCotejoComponent implements OnInit {
  cformulario:number;
  loading = true;
  anios: ItemSelectAnioViewModel[] = [];
  selectedAnio:any = new Date().getFullYear();
  selectedEncuesta : number = 0;
  selectedRegion : number = 0;
  listCotejo : any = [];
  regiones : any = [];
  arrayEstrategias : any[] = [];
  step : number;
  listPregunta : any = [];
  listRespuesta : any = [];
  listRespuestaDetalle : any = [];
  arrayCampania : any[] = [];
  textRegion : string;

  constructor(private route: ActivatedRoute,
    private metasFisicasService : MetasFisicasService,
    private monitoreoService : MonitoreoService,
    private parametroService: ParametroService,
    public modalService : ModalService
  ) {
    this.cformulario = 0;
    this.listCotejo = [];
    this.regiones = [];
    this.step = 0;
    this.arrayEstrategias = [];
    this.arrayCampania = [];
    this.textRegion = "";
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    this.selectedAnio = new Date().getFullYear();
    this.cargarData();
  }

  cargarData() {
    let parametro = new GetParametroRequest();
    parametro.parametros = "ESTRAT";
    this.arrayEstrategias = [];
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.arrayEstrategias = result.filter(x=>x.dtipo == "ESTRAT" && x.estado == 1);
    });

    let source = [this.metasFisicasService.listPeriodoAnual(),
      this.parametroService.listDre()
    ];
    forkJoin(source).subscribe(result => {
      this.anios = result[0];
      this.regiones = result[1];
      this.cargarListaCotejo(this.selectedAnio);
    });
  }

  cargarListaCotejo(anio : any) {
    let request = {"periodo" : anio};
    this.monitoreoService.listEncuestas(request).subscribe(result => {
      this.listCotejo = result;
      this.loading = false;
      this.selectedEncuesta = 0;
      this.selectedRegion = 0;
    });
  }

  setStep(index: number) {
    this.step = index;
  }

  cargarReporte() {
    this.modalService.showModalLoader(true);
    let request : any = {
      "cencuesta" : this.selectedEncuesta,
      "cusuario" : this.selectedRegion,
      "mantenimiento" : 'R'
    }
    let source = [this.monitoreoService.listPregunta(this.selectedEncuesta),
      this.monitoreoService.listRespuesta(request),
      this.monitoreoService.listRespuestaDetalle(request)
    ];
    forkJoin(source).subscribe(result => {
      this.modalService.showModalLoader(false);
      this.loading = false;
      this.listPregunta = result[0];
      this.listRespuesta = result[1];
      this.listRespuestaDetalle = result[2];
      if(this.listRespuestaDetalle.length) {
        const unique = [...new Set(this.listRespuestaDetalle.map((item:any) => item.respuesta))];
        let count : number = 1;
        unique.forEach((element:any) => {
          this.arrayCampania.push({
            denominacion : element,
            indexPosition : count
          });
          count++;
        });
      }
    });
  }

  changeRegion(event : any) {
    this.textRegion = event.source.triggerValue;
    this.listPregunta = [];
    this.listRespuesta = [];
    this.listRespuestaDetalle = [];
  }

  validEstrategia(cestrategia : number, denominacion : string) : boolean {
    return this.listRespuestaDetalle.filter((x:any)=>x.cestrategia === cestrategia && x.respuesta === denominacion);
  }

}
