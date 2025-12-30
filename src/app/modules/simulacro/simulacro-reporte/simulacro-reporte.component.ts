import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { ModalService } from "src/app/services/modal/modal.service";
import { MonitoreoService } from "src/app/services/monitoreo/monitoreo.service";
import { SimulacroService } from "src/app/services/simulacro/simulacro.service";
import { saveAs } from 'file-saver';

@Component({
    selector: 'app-simulacro-reporte',
    templateUrl: './simulacro-reporte.component.html',
    styleUrls: ['./simulacro-reporte.component.css']
})

export class SimulacroReporteComponent implements OnInit {
    loading : boolean;
    formularioId: Number;
    selectedPriorizacion : number = 0;
    listPriorizacion : any[];
    listReporte : any[];
    step : number;

    constructor(private route: ActivatedRoute,
        private monitoreoService : MonitoreoService,
        private simulacroService : SimulacroService,
        private toastr: ToastrService,
        public modalService : ModalService
    ){
        this.loading = true;
        this.formularioId = 0;
        this.selectedPriorizacion = 0;
        this.listPriorizacion = [];
        this.listReporte = [];
        this.step = 0;
    }
    ngOnInit(): void {
         this.route.params.subscribe(params =>{
            let formularioParms : string = String(params['formularioId']);
            this.formularioId = Number(formularioParms);
        });
        this.cargarData();
    }

    cargarData() {
        this.loading = true;
        this.monitoreoService.listAllPriorizacion().subscribe(result => {
            if(result.length > 0) {
                this.listPriorizacion = result;
                let findAnio = result.find((x:any) => x.periodo === new Date().getFullYear());
                this.selectedPriorizacion = findAnio === undefined ? 0 : findAnio.cpriorizacion;
                this.cargarDetail(this.selectedPriorizacion);
            }
            this.loading = false;
        }, error => {
            this.loading = false;            
        });
    }
    cargarDetail(cpriorizacion_configuracion : number) {
        this.modalService.showModalLoader(true);
        this.simulacroService.listSimulacroMonitoreo(cpriorizacion_configuracion).subscribe(result => {
            if(result.codigo === 200) {
                this.listReporte = result.resumen;
            }
            this.modalService.showModalLoader(false);
        }, error => {
            this.modalService.showModalLoader(false);
        });
    }

    downloadExcelIE() {
        this.modalService.showModalLoader(true);
        this.simulacroService.downlodadIE(this.selectedPriorizacion).subscribe((blob:Blob) => {
            this.modalService.showModalLoader(false);
            saveAs(blob,"ReporteSimulacro");
        });
    }

    porcentUgel(ugelBE : any) : number {
        let contador : number = 0;
        if(ugelBE.filter((item:any) => item.ugel .substring(0, 3) === "DRE" || item.ugel .substring(0, 3) === "GRE").length === 1) {
            contador++;
        }
        const totalUgeles = ugelBE.length - contador;
        const ugelesConCantidad = ugelBE.filter((item:any) => item.cantidad > 0).length;

        if (totalUgeles === 0) return 0;
        let result = Math.floor((ugelesConCantidad / totalUgeles) * 100);
        return  result >= 100 ? 100 : result;
    }
    getColorClass(porcentaje: number): string {
        if (porcentaje <= 30) return 'text-red';
        if (porcentaje <= 70) return 'text-orange';
        return 'text-green';
    }
    getBarClass(porcentaje: number): string {
        if (porcentaje <= 30) return 'bar-red';
        if (porcentaje <= 70) return 'bar-orange';
        return 'bar-green';
    }
    setStep(index: number) {
        this.step = index;
    }
}