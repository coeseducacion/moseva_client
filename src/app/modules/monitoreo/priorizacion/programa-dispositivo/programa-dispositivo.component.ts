import { Component, OnInit, ViewChild } from "@angular/core";
import { MatPaginator } from "@angular/material/paginator";
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute } from "@angular/router";
import { MonitoreoService } from "src/app/services/monitoreo/monitoreo.service";
import { forkJoin } from 'rxjs';
import { MonitoreoAdapter } from "src/app/adapters/monitoreo/monitoreo.adapter";
import { ModalService } from "src/app/services/modal/modal.service";
import { ParametroService } from "src/app/services/parametro/parametro.service";
import {
    CdkDragDrop,
    moveItemInArray,
    transferArrayItem,
    CdkDrag,
    CdkDropList,
  } from '@angular/cdk/drag-drop';
import { MetasFisicasService } from "src/app/services/metas/fisicas/metas-fisicas.service";
import { FormControl, FormGroup } from "@angular/forms";
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from "@angular/material/dialog";
import { ActaProgramacionComponent } from "../../modals/acta_programacion/acta_programacion.component";
import { PlanoProgramacionComponent } from "../../modals/plano_programacion/plano_programacion.component";
import { ConfirmacionComponent } from "src/app/modules/territorio/modals/confirmacion/confirmacion.component";
import { PlanoProgramacionViewComponent } from "../../modals/plano-programacion-view/plano-programacion-view.component";

@Component({
    selector: 'app-programa-dispositivo',
    templateUrl: './programa-dispositivo.component.html',
    styleUrls: ['./programa-dispositivo.component.css']
})
export class ProgramaDispositivoComponent implements OnInit {
    loading : boolean = true;
    loadingForm2 : boolean = true;
    firstFormGroup : FormGroup;
    nextPage : number;
    blockdispo : number = 0;
    formularioId: Number;
    priorizacionId : number;
    priorizacionBE : any;
    viewModel : any ;
    listDispositivosOriginal: any;
    listDispositivos: any;
    flag_finalizado : boolean;
    totalSize = 0;
    currentPage = 0;
    pageSize = 50;
    anioList: any;
    selectedAnio : number;
    displayedColumns: string[] = [
        'numero',
        'ugel',
        'codlocal',
        'codmod',
        'institucion',
        'dni_dir',
        'director',
        'codigoacta',
        'estado_registro',
        'acta'
      ];
      dataSource: MatTableDataSource<any>;
      @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
      listPriorizacion : any[];
      

    constructor(private route: ActivatedRoute,
        private monitoreoService : MonitoreoService,
        private monitorAdapter: MonitoreoAdapter,
        public modalService : ModalService,
        private parametroService : ParametroService,
        private metasFisicasService : MetasFisicasService,
        public dialog: MatDialog,
        private toastr: ToastrService,
        paginator: MatPaginator
    ) {
        this.formularioId = 0;
        this.listDispositivos = [];
        this.priorizacionId = 0;
        this.priorizacionBE = null;
        this.anioList = [];
        this.nextPage = 0;
        this.selectedAnio = 0;
        this.dataSource = new MatTableDataSource<any>();
        this.paginator = paginator;
        this.firstFormGroup  = new FormGroup({});
        this.listPriorizacion = [];
        this.flag_finalizado = false;        
    }
    ngOnInit(): void {
        this.route.params.subscribe(params =>{
            let formularioParms : string = String(params['formularioId']);
        });
        this.cargarPeriodo();
    }
    cargarPeriodo() {
        this.metasFisicasService.listPeriodoAnual().subscribe(result => {
            result = result.sort((a:any, b:any) => b.periodo - a.periodo);
            this.loading = false;
            this.anioList = result;
        }, error => {
            this.loading = false;
        });
    }
    generarDispositivo() {
        this.nextPage = 2;
        this.cargarListaPriorizacion()
    }
    cargarListaPriorizacion() {
        this.loadingForm2 = true;
        this.monitoreoService.listAllPriorizacion().subscribe(result => {
            this.loadingForm2 = false;
            if(result.length > 0) {
                result = result.sort((a:any, b:any) => b.periodo - a.periodo);
                this.listPriorizacion = result;
            }
        }, error => {
            this.loadingForm2 = false;
        });
    }
    cargarPriorizacion() {
        this.loading = true;
        let source = [this.monitoreoService.brechaPriorizacion(this.priorizacionBE.cpriorizacion),
          this.monitoreoService.listaPriorizacionDre(this.priorizacionBE.cpriorizacion)
        ];
        forkJoin(source).subscribe(result => {
            this.loading = false;
            this.dataSource = new MatTableDataSource<any>();
            let brecharesult = result[0];
            let listprioresult = result[1];
            this.blockdispo = brecharesult.codigo;
            this.viewModel = this.monitorAdapter.GetPriorizadasDre(listprioresult);
            this.dataSource = this.viewModel.resultData;
            this.totalSize = listprioresult.length;
        });
    }

    cargarData() {
        this.loading = true;
        let source = [this.monitoreoService.listaActaDre(this.selectedAnio),
            this.parametroService.listDispositivos()
        ];
        forkJoin(source).subscribe(result => {
            this.loading = false;
            const response = this.monitorAdapter.GetProgramadoActa(result[1],result[0]);
            this.listDispositivos = response.result;
            this.flag_finalizado = response.finalizado;
            this.listDispositivosOriginal = this.listDispositivos;
            this.formgroupActa(this.listDispositivos);
        });
    }

    formgroupActa(listData : any) {
        let group : any ={};
        listData.forEach((item:any) => {
            group[item.cdispositivo.toString()+'_'+item.cdispositivo_item.toString()+'_dispo']=new FormControl({value:item.checked ,disabled:false});
        });
        this.firstFormGroup = new FormGroup(group);
    }

    applyFilter(event: Event) {
        const filterValue = (event.target as HTMLInputElement).value;
        this.dataSource.filter = filterValue.trim().toLowerCase();
        if (this.dataSource.paginator) {
            this.dataSource.paginator.firstPage();
        }
    }

    generarActa() {
        this.nextPage = 1;
    }

    backForm() {
        this.selectedAnio = 0;
        this.priorizacionBE = null;
        this.nextPage = 0;
    }

    finalizarActa() {
        let count : number = 0;
        Object.entries(this.firstFormGroup.value).forEach(val=> {
            if(val[1]) {
                count++;
            }
        });
        if(count === 0) {
            this.toastr.info("Necesita registrar al menos un item", 'Información');
            return;
        }
        let request = {
            cperiodo : this.selectedAnio,
            opc : "F"
        };
        this.monitoreoService.saveActaDre(request).subscribe(result => {
            if(result.codigo === 200) {
                this.toastr.success("Se finalizó correctamente", 'Exitoso');
                this.cargarData();
            } else {
                this.toastr.error(result.mensaje, 'Error');
            }
        }, error => {
            this.toastr.error("Error al finalizar la información", 'Error');
        });
    }
    getDay() {
        return new Date();
    }
    drop(event: CdkDragDrop<string[]>) {
        if (event.previousContainer === event.container) {
          moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
        } else {
          transferArrayItem(
            event.previousContainer.data,
            event.container.data,
            event.previousIndex,
            event.currentIndex,
          );
        }
    }
    saveActa() {
        let requestDetail : any = [];
        let count : number = 0;
        Object.entries(this.firstFormGroup.value).forEach(val=> {
            if(val[1]) {
                let id_split =  val[0].split("_");
                let cdispositivo : number = Number(id_split[0]);
                let cdispositivo_item : number = Number(id_split[1]);
                let ordenIndex : number = this.listDispositivos.findIndex((x:any) => x.cdispositivo === cdispositivo);
                requestDetail.push({
                    "cdispositivo" : cdispositivo,
                    "cdispositivo_item" : cdispositivo_item,
                    "orden" : ordenIndex + 1
                });
                count++;
            }
        });
        if(count > 0) {
            let request = {
                cperiodo : this.selectedAnio,
                detail : requestDetail,
                opc : "U"
            };
            this.monitoreoService.saveActaDre(request).subscribe(result => {
                if(result.codigo === 200) {
                    this.toastr.success("Se guardó correctamente", 'Exitoso');
                    this.cargarData();
                }
            }, error => {
                this.toastr.error("Error al guardar la información", 'Error');
            });
        } else {
            this.toastr.info("Necesita seleccionar al menos 1 item", 'Informacion');
        }
    }
    programarActa(row : any) {
        row.cpriorizacion_configuracion = this.priorizacionBE.cpriorizacion;
        row.flag_habilitado = row.codigo_acta !== "" ? false : this.priorizacionBE.estado;
        const dialogRef = this.dialog.open(ActaProgramacionComponent,{
            data: row
        });
        dialogRef.afterClosed().subscribe(result => {
            if(result) {
                this.cargarPriorizacion();
            }
        });
    }
    programarPlano(row : any) {
        row.cpriorizacion_configuracion = this.priorizacionBE.cpriorizacion;
        row.flag_habilitado = this.priorizacionBE.estado;
        if(row.cplano > 0) {
            const dialogRef = this.dialog.open(PlanoProgramacionViewComponent,{
                data: row
            });
        }
        else {
            const dialogRef = this.dialog.open(PlanoProgramacionComponent,{
                data: row
            });
            dialogRef.afterClosed().subscribe(result => {
                if(result) {
                    this.cargarPriorizacion();
                }
            });
        }
    }
    generarCodigo() {
        let contador_registro = this.dataSource.data.filter((x:any) => x.flag_registro === false && x.tiene_dispo).length;
        let contador_codigo = this.dataSource.data.filter((x:any) => x.codigo_acta === "" && x.tiene_dispo).length;
        if(contador_registro > 0) {
            this.toastr.info("Necesita completar el registro en todas las actas", 'Información');
            return;
        }
        if(contador_codigo === 0) {
            this.toastr.info("Ya se generó el codigo para todas las actas", 'Información');
            return;
        }
        let data : any = {};
            data.message = "¿Está seguro de generar el código?";
            data.title = "GENERAR CÓDIGO CORRELATIVO";
            const dialogRef = this.dialog.open(ConfirmacionComponent,{
              data: data
        });
        dialogRef.afterClosed().subscribe(result => {
            if(result) {
                this.monitoreoService.generateCodigoActa(this.priorizacionBE.cpriorizacion).subscribe(result => {
                    if(result.codigo === 200) {
                        this.toastr.success("Se generó los codigos correctamente", 'Exitoso');
                        this.cargarPriorizacion();
                    }
                }, error => {
                    this.toastr.error("Error al generar los codigos", 'Error');
                });
            }
        });
    }
}