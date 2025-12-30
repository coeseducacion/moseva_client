import { SelectionModel } from "@angular/cdk/collections";
import { Component, OnInit } from "@angular/core";
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { MonitoreoAdapter } from "src/app/adapters/monitoreo/monitoreo.adapter";
import { ModalService } from "src/app/services/modal/modal.service";
import { MonitoreoService } from "src/app/services/monitoreo/monitoreo.service";
import { SimulacroService } from "src/app/services/simulacro/simulacro.service";

@Component({
  selector: 'app-simulacro-ie',
  templateUrl: './simulacro-ie.component.html',
  styleUrls: ['./simulacro-ie.component.css']
})

export class SimulacroIeComponent implements OnInit {
    loading : boolean;
    formularioId: Number;
    selectedPriorizacion : number = 0;
    listPriorizacion : any[];
    viewModel : any;
    dataSource: MatTableDataSource<any>;
    selection = new SelectionModel<any>(true, []);

    displayedColumns: string[] = [
        'opcionedit',
        'numero',
        'codmod',
        'codlocal',
        'nombreie',
      ];

    constructor(private route: ActivatedRoute,
        private monitoreoService : MonitoreoService,
        public modalService : ModalService,
        private monitorAdapter: MonitoreoAdapter,
        private toastr: ToastrService,
        private simulacroService : SimulacroService
    ){
        this.loading = true;
        this.formularioId = 0;
        this.selectedPriorizacion = 0;
        this.listPriorizacion = [];
        this.dataSource = new MatTableDataSource<any>();
        this.selection = new SelectionModel<any>(true, []);
    }
    ngOnInit(): void {
        this.route.params.subscribe(params =>{
            let formularioParms : string = String(params['formularioId']);
            this.formularioId = Number(formularioParms);
        });
        this.cargarData();
    }
    cargarData() {
        this.monitoreoService.listAllPriorizacion().subscribe(result => {
            if(result.length > 0) {
                this.listPriorizacion = result;
                let findAnio = result.find((x:any) => x.periodo === new Date().getFullYear());
                this.selectedPriorizacion = findAnio === undefined ? 0 : findAnio.cpriorizacion;
                this.selection = new SelectionModel<any>(true, []);
                if(this.selectedPriorizacion !== 0)
                    this.cargarDetail(this.selectedPriorizacion);
                
            }
            this.loading = false;
        }, error => {
            this.loading = false;            
        });
    }
    cargarDetail(cpriorizacion : number) {
        this.selection = new SelectionModel<any>(true, []);
        this.modalService.showModalLoader(true);
        this.monitoreoService.listaProgramacion(cpriorizacion).subscribe(result => {
            if(result.length > 0) {
                let listprioresult = result;
                this.viewModel = this.monitorAdapter.GetPriorizadasSimulacro(listprioresult);
                this.dataSource = this.viewModel.resultData;
                this.selection.select(...this.dataSource.data.filter((x:any)=>x.flag_simulacro == true));
            }
            this.modalService.showModalLoader(false);
        }, error => {
            this.modalService.showModalLoader(false);
        });
    }

    countlocales() : number {
        const unique = [...new Set(this.selection.selected.map((item : any) => parseInt(item.codlocal)))];
        return unique.length;
    }

    saveListSimulacro() {
        let arrayIe : string[] = [];
        this.modalService.showModalLoader(true);
        this.selection.selected.forEach(item => {
            arrayIe.push(item.codlocal);        
        });
        let request = {
            "priorizacionId": this.selectedPriorizacion,
            "data" : arrayIe
        };
        this.simulacroService.saveSimulacroMonitoreo(request).subscribe(result => {
            if(result.mensaje === "OK") {
              this.toastr.success("Se registro correctamente", 'Exitoso');
              this.cargarDetail(this.selectedPriorizacion);
            }
        }, error => {
            this.modalService.showModalLoader(false);
        });
    }

    groupCheckLocal(event : any, row : any) : boolean {
        if(event.checked)
            this.selection.select(...this.dataSource.data.filter(x=>x.codlocal == row.codlocal));
        else
            this.selection.deselect(...this.dataSource.data.filter(x=>x.codlocal == row.codlocal));
        return true;
      }

    applyFilter(event: Event) {
        const filterValue = (event.target as HTMLInputElement).value;
        this.dataSource.filter = filterValue.trim().toLowerCase();
        if (this.dataSource.paginator) {
          this.dataSource.paginator.firstPage();
        }
    }
}