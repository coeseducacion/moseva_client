import { Component, OnInit } from "@angular/core";
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute, Router } from "@angular/router";
import { MonitoreoService } from "src/app/services/monitoreo/monitoreo.service";
import { ToastrService } from 'ngx-toastr';
import { GetListFichas } from "src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-ficha-monitoreo/request/list_fichas.request";
import { ModalService } from "src/app/services/modal/modal.service";

@Component({
  selector: 'app-ficha-region-validacion',
  templateUrl: './ficha-region-validacion.component.html',
  styleUrls: ['./ficha-region-validacion.component.css']
})

export class FichaRegionValidacionComponent implements OnInit {
    formularioId : Number;
    loading : boolean = true;
    selectFicha : number;
    periodo : number= new Date().getFullYear();
    listFichas:any = [];
    displayedColumns: string[] = [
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
        public modalService : ModalService
    ){
        this.formularioId = 0;
        this.selectFicha = 0;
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
        this.listarFichas();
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
        this.monitoreoService.validateDocFichaList(this.selectFicha).subscribe(result => {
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
            './validacion-ficha-region', 
            this.formularioId.toString(), 
            'validacion-documento', 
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