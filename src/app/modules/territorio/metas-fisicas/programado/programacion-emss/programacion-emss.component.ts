import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { Location } from '@angular/common';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { forkJoin } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { ModalService } from 'src/app/services/modal/modal.service';
import { FormControl, FormGroup } from '@angular/forms';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-programacion-emss',
  templateUrl: './programacion-emss.component.html',
  styleUrls: ['./programacion-emss.component.css']
})
export class ProgramacionEmssComponent implements OnInit {
  cmap : number;
  formularioId: Number;
  loading : boolean;
  periodo : string;
  anio : number;
  listMes : any;
  flag_form : number;
  listEmss : any;
  listEmergencia : any;
  listCabeceraEmergencia : any;
  filePlan : any;
  emssFormGroup : any;
  flagEdit : boolean;
  fileIniPlan : any;
  fileDelete : any;
  cmes : number;
  mes : string;
  boletin : string;
  boletin_cantidad : number;
  reporte_dre : string;
  reporte_dre_cantidad : number;
  reporte_ugel : string;
  reporte_ugel_cantidad : number;

  constructor(private route: ActivatedRoute,
      private homeViewComponentComponent:HomeViewComponentComponent,
      private metasFisicasService : MetasFisicasService,
      private parametroService : ParametroService,
      private toastr: ToastrService,
      public modalService : ModalService,
      private location: Location
  ) {
    this.cmap = 0;
    this.formularioId = 0;
    this.flag_form = 0;
    this.periodo = "";
    this.loading = true;
    this.emssFormGroup = new FormGroup({});
    this.flagEdit = false;
    this.listEmss = [];
    this.cmes = 0;
    this.mes = "";
    this.boletin = "";
    this.boletin_cantidad = 0;
    this.reporte_dre = "";
    this.reporte_dre_cantidad = 0;
    this.reporte_ugel = "";
    this.reporte_ugel_cantidad = 0;
    this.anio = 0;
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['cmap']);
      if(formularioParms.split('_').length>1) {
        let parms : string[] = formularioParms.split('_');
        this.cmap = Number(parms[0]);
        this.periodo = parms[1];
      }
    });
    const valor = sessionStorage.getItem('valor');
    const periodo = sessionStorage.getItem('periodo');
    this.anio = Number(periodo);
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.cargarData();
  }

  cargarData() {
    let parametro = new GetParametroRequest();
    parametro.parametros = "MES,";
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.loading = false;
      this.listMes = result.filter(x=>x.dtipo == "MES" && x.estado == 1);
    }, error => {
      this.loading = false;
    });
  }

    downloadEmss(cmes : number, mes : string) {
      this.flag_form = 1;
      this.loading = true;
      this.listEmss = [];
      this.listEmergencia = [];
      this.listCabeceraEmergencia = [];
      this.cmes = cmes;
      this.mes = mes;
      let requestemergencia : any = {
        "anio":this.anio,
        "meses":[cmes]
      }
      this.metasFisicasService.listEmergencia(requestemergencia).subscribe(result => {
        this.loading = false;
        if(result.code === 200) {
          this.listEmss.push({
            "cemss" : 0,
            "cmes" : cmes,
            "mes" : mes,
            "url_archivo" : ""
          });
          this.listEmergencia = result.body;
          this.listCabeceraEmergencia = result.data;
        }
      }, error => {
        this.loading = false;
      });
    }

    back() {
      this.boletin = "";
      this.boletin_cantidad = 0;
      this.reporte_dre = "";
      this.reporte_dre_cantidad = 0;
      this.reporte_ugel = "";
      this.reporte_ugel_cantidad = 0;
      this.flag_form = 0;
    }
  
    cargaFormGroup(listRespuesta : any) {
      this.emssFormGroup = new FormGroup({});
      let group : any ={};
      let label : string = "";
      listRespuesta.forEach((element:any) => {
        label = element.cemss.toString()+"_"+element.cmes.toString();
        group[label]=new FormControl({value:element.url_archivo,disabled:!this.flagEdit});
        this.fileIniPlan.push({
          cemss: element.cemss,
          cmes : element.cmes,
          valor : element.url_archivo
        });
      });
      this.emssFormGroup = new FormGroup(group);
    }

    downloadPdfEmss() {
      this.modalService.showModalLoader(true);
      let requestemergencia : any = {
        "anio":this.anio,
        "meses":[this.cmes],
        "boletin" : this.boletin,
        "cantidad_boletin" : this.boletin_cantidad,
        "dre_daño" : this.reporte_dre,
        "cantidad_dre_daño" : this.reporte_dre_cantidad,
        "ugel_daño" : this.reporte_ugel,
        "cantidad_ugel_daño" : this.reporte_ugel_cantidad,
        "mes" : this.mes
      };
      this.metasFisicasService.downloadEmss(requestemergencia).subscribe((blob:Blob) => {
          this.modalService.showModalLoader(false);
          saveAs(blob,"ProgramaciónTrimestral.pdf");
      });
    }
  
    backForm() {
      this.location.back();
    }
    returnEmergenciaMes(data:any,cmes:string) {
      var dataSet = data.filter((x:any)=>parseInt(x.mes).toString() === cmes.toString());
      return dataSet;
    }
    returnPeligro(data:any, tipo_reporte: string, ugel: string) {
      var dataSet = data.filter((x:any)=>x.tipo_reporte === tipo_reporte)[0].peligro;
      return dataSet;
    }
}
