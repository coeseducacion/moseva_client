import { Component, OnInit } from "@angular/core";
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute, Router } from "@angular/router";
import { MonitoreoService } from "src/app/services/monitoreo/monitoreo.service";
import { ToastrService } from 'ngx-toastr';
import { GetListFichas } from "src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-ficha-monitoreo/request/list_fichas.request";
import { ModalService } from "src/app/services/modal/modal.service";
import { ListParametroResponse } from "src/app/agents/parametros/response/list-parametro.response";
import { GetParametroRequest } from "src/app/agents/parametros/request/get-parametro.request";
import { ParametroService } from "src/app/services/parametro/parametro.service";

@Component({
  selector: 'app-ficha-odenaged-validacion',
  templateUrl: './ficha-odenaged-validacion.component.html',
  styleUrls: ['./ficha-odenaged-validacion.component.css']
})

export class FichaOdenagedValidacionComponent implements OnInit {
    formularioId : Number;
    loading : boolean = true;
    selectFicha : number;
    selectDre : string = "0";
    dreList: ListParametroResponse[];
    periodo : number= new Date().getFullYear();
    listFichas:any = [];
    displayedColumns: string[] = [
        'dre',
        'ugel',
        'culminados',
        'verificados', 
        'avance',
        'opcionedit'
    ];
    dataSource: MatTableDataSource<any>;

    constructor(private route: ActivatedRoute,
        private monitoreoService : MonitoreoService,
        private toastr: ToastrService,
        private router: Router,
        private parametroService : ParametroService,
        public modalService : ModalService
    ){
        this.formularioId = 0;
        this.selectFicha = 0;
        this.dreList = [];
        this.dataSource = new MatTableDataSource<any>();
    }

    ngOnInit(): void {
        this.route.params.subscribe(params =>{
            let formularioParms : string = String(params['formularioId']);
            this.formularioId = Number(formularioParms);
        });
        this.cargarData();
    }

    cargarData() {
        this.listarDre();
    }

    listarDre() {
        let parametro = new GetParametroRequest();
        parametro.parametros = "DRE";
        this.parametroService.listParametros(parametro).subscribe(result => {
            this.dreList = result.filter(x=>x.dtipo == "DRE");
            this.listarFichas();
        });
    }
    listarFichas() {
        let request = new GetListFichas();
        request.cusuario = 0;
        request.cperfil = 0;
        request.fechaini = "01/01/1900";
        request.fechafin = "01/01/2100";
        request.tipo = "A";
        this.monitoreoService.listFichas(request).subscribe(result => {
            this.loading = false;
            this.listFichas = result;
            this.listFichas = this.listFichas.filter((x:any)=>x.periodo > 2019);
            let listfichaId = this.listFichas.filter((x:any)=>x.periodo === this.periodo);
            if(listfichaId.length > 0) {
                this.selectFicha = listfichaId[0].cficha;
                this.listarUgelDocumentos();
            }
        }, error=> {
            this.toastr.error("Error al obtener datos", 'Error');
        });
    }
    listarUgelDocumentos() {
        this.modalService.showModalLoader(true);
        this.monitoreoService.validateDocFichaOdenagedList(this.selectFicha, Number(this.selectDre)).subscribe(result => {
            this.modalService.showModalLoader(false);
            if(result.code === 200) {
                this.dataSource = new MatTableDataSource<any>(result.result);
            }
        }, error =>{
            this.toastr.error("Error al obtener datos", 'Error');
        })
    }

    verDocumentos(event: any, row: any) {
        this.router.navigate([
            './validacion-ficha-odenaged',
            this.formularioId.toString(),
            'validacion-odenaged-documento',
            row.cugel,
            this.selectFicha
        ]);
    }

    applyFilter(event: Event) {
        const filterValue = (event.target as HTMLInputElement).value;
        this.dataSource.filter = filterValue.trim().toLowerCase();
        if (this.dataSource.paginator) {
            this.dataSource.paginator.firstPage();
        }
    }
}