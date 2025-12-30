import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { Location } from '@angular/common';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { ItemTablePrioViewModel } from '../viewmodels/item-table-prio.viewmodel';
import { forkJoin } from 'rxjs';
import { MonitoreoAdapter } from 'src/app/adapters/monitoreo/monitoreo.adapter';
import { SelectionModel } from '@angular/cdk/collections';
import { ItemCheckPriorizacionViewModel } from '../viewmodels/item-check-priorizacion.viewmodel';
import { MatDialog } from '@angular/material/dialog';
import { BuscarDniComponent } from '../../ficha_monitoreo/modal/buscar-dni/buscar-dni.component';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ToastrService } from 'ngx-toastr';
import { GenericConfirmComponent } from '../../ficha_monitoreo/modal/generic-confirm/generic-confirm.component';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { ConfirmacionComponent } from 'src/app/modules/territorio/modals/confirmacion/confirmacion.component';
import { saveAs } from 'file-saver';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { AppConstants } from 'src/app/shared/app.constants';

@Component({
  selector: 'app-programa-priorizacion',
  templateUrl: './programa-priorizacion.component.html',
  styleUrls: ['./programa-priorizacion.component.css']
})
export class ProgramaPriorizacionComponent implements OnInit {
    viewModel : any ;
    loading : boolean = true;
    loadingServidor : boolean = true;
    blockmeta : number = 0;
    blockdispo : number = 0;
    finalizado : number = 0;
    validateFinal : number = 0;
    cantidad_docente : number = 0;
    selectedAnio:any = 0;
    selectedPriorizacion : number = 0;
    listCaracteristica : any;
    anioList: any;
    totalSize = 0;
    currentPage = 0;
    pageSize = 50;
    blockPrioDispo : boolean = true;
    blockPrioTable: boolean = false;
    blockServidor : number = 0;
    blockMasivo : number = 0;
    meta : number;
    metaInicial : number;
    editServidor : number;
    fichaId : number;
    formularioId: Number;
    periodoSelect:boolean;
    listpriorizados:any = [];
    listServidores : any = {};
    displayedColumns: string[] = [
      'numero',
      'codmod',
      'codlocal', 
      'nombreie',
      'modalidad',
      'dni_dir',
      'director',
      'tdocente',
      'docente',
      'prio_dispo',
      'prio_plano'
    ];
    listPriorizacion : any[];
    dataSource: MatTableDataSource<any>;
    @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;

  constructor(private route: ActivatedRoute,
      private fb: FormBuilder,
      private monitorAdapter: MonitoreoAdapter,
      private monitoreoService : MonitoreoService,
      private location: Location,
      public dialog: MatDialog,
      private toastr: ToastrService,
      public modalService : ModalService,
      private parametroService : ParametroService,
      paginator: MatPaginator,
      private metasFisicasService : MetasFisicasService,
      private homeViewComponentComponent:HomeViewComponentComponent) {
        this.formularioId = 0;
        this.periodoSelect = false;
        this.fichaId = 0;
        this.selectedPriorizacion = 0;
        this.meta = 0;
        this.metaInicial = 0;
        this.blockdispo = 0;
        this.finalizado = 0;
        this.validateFinal = 0;
        this.editServidor = 0;
        this.cantidad_docente = 0;
        this.listServidores = {};
        this.listPriorizacion = [];
        this.anioList = [];
        this.blockServidor = 0;
        this.selectedAnio = 0;
        this.dataSource = new MatTableDataSource<any>();
        this.paginator = paginator;
       }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.formularioId = Number(formularioParms);
      this.fichaId = this.selectedPriorizacion;
    });
    this.cargarData();
  }

  cargarData() {
    let source = [this.monitoreoService.listAllPriorizacion(),
      this.metasFisicasService.listPeriodoAnual()
    ];
    forkJoin(source).subscribe(result => {
      this.loading = false;
      if(result[1].length > 0) {
        this.anioList = result[1];
      }
      if(result[0].length > 0) {
        this.listPriorizacion = result[0];
        let findAnio = result[0].find((x:any) => x.periodo === new Date().getFullYear());
        this.selectedPriorizacion = findAnio === undefined ? 0 : findAnio.cpriorizacion;
        if(this.selectedPriorizacion !== 0)
          this.cargarDetail(this.selectedPriorizacion);
        this.cargarParametros();
      }
    }, error => {
      this.loading = false;
    });
  }

  cargarParametros() {
    let parametro = new GetParametroRequest();
    parametro.parametros = "CARACT,MODAL,";
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.listCaracteristica = result.filter(x=>x.dtipo == "CARACT" && x.descripcion != "No disponible");
    });
  }

  cargarDetail(cpriorizacion : number) {
    this.searchPeriodo(cpriorizacion);
    this.modalService.showModalLoader(true);
    let source = [this.monitoreoService.brechaPriorizacion(cpriorizacion),
      this.monitoreoService.listaProgramacion(cpriorizacion)
    ];
    forkJoin(source).subscribe(result => {
      this.modalService.showModalLoader(false);
      this.dataSource = new MatTableDataSource<any>();
      this.loading = false;
      let brecharesult = result[0];
      let listprioresult = result[1];
      this.blockServidor = brecharesult.mensajeextra3;
      this.blockdispo = brecharesult.mensajeextra3;
      this.finalizado = brecharesult.mensajeextra4;
      this.viewModel = this.monitorAdapter.GetPriorizadas(listprioresult);
      this.dataSource = this.viewModel.resultData;
      this.totalSize = listprioresult.length;
      this.listpriorizados = this.dataSource.data;
      this.modalService.showModalLoader(false);
    });
  }

  searchPeriodo(cpriorizacion : number) {
    this.loadingServidor = true;
    let priorizacion = this.listPriorizacion.find(x => x.cpriorizacion === cpriorizacion);
    let anio = this.anioList.find((x:any) => x.periodo === priorizacion?.periodo);
    this.selectedAnio = anio === undefined ? 0 :anio?.cperiodo_anio;
    this.monitoreoService.listaPriorizacionFormacion(this.selectedAnio).subscribe(result => {
      this.loadingServidor = false;
      this.listServidores = result;
      this.cantidad_docente = this.listServidores.codigo;
    }, error => {
      this.loadingServidor = false;
    });
  }

  exportListIE() {
    this.modalService.showModalLoader(true);
    this.monitoreoService.downloadListIEUGEL(this.fichaId,0,0).subscribe((blob:Blob) => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"DescargaListaIE");
    });
  }

  searchDNI(row : any) {
    const dialogRef = this.dialog.open(BuscarDniComponent,{
      data: row
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result != undefined) {
        if(result.length > 0){
          row.director = result.director;
          row.dni_director = result.dni_director;
        }
      }
    });
  }

  classTypePeligro(row : any) : string {
    let classType = "";
    if(row.priorizado !== "brecha") {
      classType = row.nivel_local == 'MUY ALTO' ? 'nivelTopUpper' : row.nivel_local == 'ALTO' ? 'nivelUpper' : row.nivel_local == 'MEDIO' ? 'nivelMidle' :row.nivel_local == 'BAJO' ? 'nivelLower' : 'nivelTopLower';
    }
    return classType;
  }

  validateProgramacion() {
    return this.blockdispo === 1 || (this.blockdispo === 0 && this.dataSource.data.filter(x=> x.dni_director === "" || x.dni_director === "00000000" || x.director === "").length > 0);
  }

  finalizarPrio() {
    const countPrio = this.dataSource.data.filter(x=>x.prio_dispositivo === "SI").length;
    let requestDialog = {
      "title" : "Finalizar Priorización",
      "body" : "¿Esta seguro de finalizar la Priorización?",
    }
    if(countPrio === 0) {
      requestDialog = {
        "title" : "Finalizar Priorización",
        "body" :  "No hay Instituciones Educativas beneficiadas con dispositivos "+
                  "¿Esta seguro de finalizar la Priorización?",
      }
    } else if(this.cantidad_docente === 0) {
      requestDialog = {
        "title" : "Finalizar Priorización",
        "body" :  "No hay servidores a capacitar por parte de la UGEL "+
                  "¿Esta seguro de finalizar la Priorización?",
      }
    }
    const dialogRef = this.dialog.open(GenericConfirmComponent,{
      data: requestDialog
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result){
        this.modalService.showModalLoader(true);
        let request = {
          "cpriorizacion_conf" : this.selectedPriorizacion,
          "meta" : this.meta,
          "opc" : "P"
        }
        this.monitoreoService.saveMetaPriorizacion(request).subscribe(result => {
          if(result.mensaje === "OK") {
            this.cargarDetail(this.selectedPriorizacion);
            this.toastr.success("Se finalizó la priorización correctamente", 'Success');
          }
          else {
            this.toastr.info(result.mensaje, 'Info');
            this.modalService.showModalLoader(false);
          }
        },
      error =>{
        this.modalService.showModalLoader(false);
      });
      }
    });
  }

  saveListPriorizacion() {
    this.modalService.showModalLoader(true);
    let arrayIe : any[] = [];
    this.dataSource.data.forEach(x => {
      arrayIe.push({
        "cpriorizacion_detalle" : x.cpriorizacion_detalle,
        "director" : x.director,
        "dni_director" : x.dni_director,
        "capacitados" : x.cantidad_docentes,
        "director_capacitado" : x.director_capacitado,
        "ccaracteristica" : x.ccaracteristica
      });
    });
    
    let request = {
      "data" : arrayIe
    };
    this.monitoreoService.savePrioProgramado(request).subscribe(result => {
      if(result.mensaje === "OK"){
        this.toastr.success("Se registro correctamente", 'Success');
        this.modalService.showModalLoader(false);
      }
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }

  validateUpdatePrio() {
    return this.blockdispo === 1;
  }

  selectPrioDispo(row : any, priorizado : string) {
    const validate = this.dataSource.data.filter(x=>x.codlocal === row.codlocal && x.codmodulo === row.codmodulo && x.dni_director !== "" && x.dni_director !== "00000000").length;
    if(validate > 0) {
      let data : any = {};
      data.message = "¿Está seguro de " + (priorizado == "NO" ? " des": "") + "priorizar con dispositivo de seguridad la Institución Educativa " + row.nombreie +"?";
      data.title = (priorizado == "NO" ? " DES": "") +"PRIORIZAR DISPOSITIVO"
      const dialogRef = this.dialog.open(ConfirmacionComponent,{
        data: data
      });
      dialogRef.afterClosed().subscribe(result => {
        if(result) {
          this.modalService.showModalLoader(true);
          let request : any = {};
          request.fichaId = this.selectedPriorizacion;
          request.codmodular = row.codmodulo;
          request.priorizar = priorizado;
          this.monitoreoService.savePrioDispositivo(request).subscribe(result => {
            if(result.mensaje === "OK") {
              this.dataSource.data.filter(x=>x.codlocal === row.codlocal).forEach(x=>{
                let index = this.dataSource.data.findIndex((f:any) => f.codmodulo == x.codmodulo);
                this.dataSource.data[index].prio_dispositivo = priorizado;
              });
              this.toastr.success("Se registro correctamente", 'Exitoso');
            } else {
              this.toastr.error("Hubo un error al guardar la información", 'Error');
            }
            this.modalService.showModalLoader(false);
          });
        }
      })
    } else {
      this.toastr.info("Necesita registrar un director en el nivel educativo", 'Información');      
    }
  }

  selectPlano(row : any, priorizado : boolean) {
    const validate = this.dataSource.data.filter(x=>x.codlocal === row.codlocal && x.codmodulo === row.codmodulo && x.dni_director !== "" && x.dni_director !== "00000000").length;
    if(validate > 0) {
      let data : any = {};
      data.message = "¿Está seguro de " + (!priorizado ? " des": "") + "priorizar el plano de seguridad en la Institución Educativa " + row.nombreie +"?";
      data.title = (!priorizado ? " DES": "") +"PRIORIZAR PLANO"
      const dialogRef = this.dialog.open(ConfirmacionComponent,{
        data: data
      });
      dialogRef.afterClosed().subscribe(result => {
        if(result) {
          this.modalService.showModalLoader(true);
          let request : any = {};
          request.fichaId = this.selectedPriorizacion;
          request.codmodular = row.codmodulo;
          request.priorizar = priorizado;
          this.monitoreoService.savePrioPlano(request).subscribe(result => {
            if(result.mensaje === "OK") {
              this.dataSource.data.filter(x=>x.codlocal === row.codlocal).forEach(x=>{
                let index = this.dataSource.data.findIndex((f:any) => f.codmodulo == x.codmodulo);
                this.dataSource.data[index].tiene_plano = priorizado;
              });
              this.toastr.success("Se registro correctamente", 'Exitoso');
            } else {
              this.toastr.error("Hubo un error al guardar la información", 'Error');
            }
            this.modalService.showModalLoader(false);
          });
        }
      })
    } else {
      this.toastr.info("Necesita registrar un director en el nivel educativo", 'Información');      
    }
  }

  updateDocentes(row : any, event:Event) {
    row.cantidad_docentes = (event.target as HTMLInputElement).value;
  }

  validateDocente(event : any) {
  }
  
  fullnameDir(director : string) : string {
    return director.replace(/-/g, ' ');
  }

  validateBlockCaract(row : any) : boolean {
    const index = this.dataSource.data.findIndex(x=>x.codlocal === row.codlocal && x.codmodulo === row.codmodulo);
    let value = this.dataSource.data[index];
    let item = this.listCaracteristica.find((x:any) => x.codigo === value.ccaracteristica);
    let dir_cap = this.dataSource.data[index].director_capacitado;
    if(item?.descripcion === AppConstants.Caracteristica.Unidocente) {
      this.dataSource.data[index].cantidad_docentes = 0;
      this.dataSource.data[index].director_capacitado = true;
    } else {
      this.dataSource.data[index].director_capacitado = dir_cap;
    }
      
    return item?.descripcion === AppConstants.Caracteristica.Unidocente ? true : false;
  }

  updateCapaDirector(row : any, capacitado : string) {
    const data = this.dataSource.data.filter(x=>x.codlocal === row.codlocal && x.codmodulo === row.codmodulo && x.dni_director !== "" && x.dni_director !== "00000000").length;
    if(data > 0) {
      this.dataSource.data.filter(x=>x.codlocal === row.codlocal && x.dni_director === row.dni_director).forEach(x => {
        let index = this.dataSource.data.findIndex((f:any) => f.codmodulo == x.codmodulo);
        this.dataSource.data[index].director_capacitado = capacitado === "1";
      });
    } else {
      this.toastr.info("Necesita registrar un director en el nivel educativo", 'Información');      
    }
  }

  finalizarDispo() {
    const count = this.dataSource.data.filter(x=>x.prio_dispositivo === "SI").length
    if(count > 0) {
      let requestDialog = {
        "title" : "Finalizar Priorización Dispositivo",
        "body" : "¿Esta seguro de finalizar la Priorización por Dispositivo?",
      }
      const dialogRef = this.dialog.open(GenericConfirmComponent,{
        data: requestDialog
      });
      dialogRef.afterClosed().subscribe(result => {
        if(result) {
          this.modalService.showModalLoader(true);
          let request = {
            "cpriorizacion_conf" : this.selectedPriorizacion,
            "meta" : this.meta,
            "opc" : "D"
          }
          this.monitoreoService.saveMetaPriorizacion(request).subscribe(result => {
            this.toastr.success("Se finalizó la priorización por dispositivos correctamente", 'Exitoso');
            this.cargarDetail(this.selectedPriorizacion);
          }, error => {
            this.toastr.error("Error al finalizar la priorización", 'Error');
          });
        }
      });
    } else {
      this.toastr.info("No cuenta con Instituciones beneficiadas con dispositivos", 'Información');
    }
    
  }

  countdirector() {
    const dataDistinct = Array.from(
      new Map(
        this.dataSource.data
          .filter(
            x =>
              x.dni_director !== "" &&
              x.dni_director !== "00000000" &&
              x.director_capacitado === true
          )
          .map(item => [item.dni_director, item])
      ).values()
    );

    const cantidad = dataDistinct.length;
    return cantidad;
  }
  countcapacitados() {
    const sum = this.dataSource.data.reduce((s : number, a) => s + parseInt(a.cantidad_docentes === '' ? 0 : a.cantidad_docentes), 0);
    return sum;
  }

  countDispositivos() {
    const data = this.dataSource.data.filter(x=>x.prio_dispositivo === "SI");
    const unique = Array.from(
      new Map(
        data.map((item: any) => [item.codlocal, item])
      ).values()
    );
    return unique.length;
  }

  countPlanos() {
    const data = this.dataSource.data.filter(x=>x.tiene_plano);
    const unique = Array.from(
      new Map(
        data.map((item: any) => [item.codlocal, item])
      ).values()
    );
    return unique.length;
  }

  editServidorCapacitacion(edit : number) {
    this.editServidor = edit;
    if(edit === 0) {
      this.modalService.showModalLoader(true);
      let request = {
        cperiodo_anio : this.selectedAnio,
        cantidad : this.cantidad_docente
      }
      this.monitoreoService.saveProgramadoFormacion(request).subscribe(result => {
        if(result.codigo === 200) {
          this.toastr.success("Se actualizó la cantidad de servidores capacitados", 'Exitoso');
        } else {
          this.toastr.info(result.mensaje, 'Información');
        }
        this.modalService.showModalLoader(false);
      }, error => {
        this.modalService.showModalLoader(false);
        this.toastr.error("Error al guardar los servidores capacitados", 'Error');
      });
    }
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  handlePage(e: any) {
    this.currentPage = e.pageIndex;
    this.pageSize = e.pageSize;
    this.iterator();
  }

  private iterator() {
    const end = (this.currentPage + 1) * this.pageSize;
    const start = this.currentPage * this.pageSize;
    const part = this.listpriorizados.slice(start, end);
    this.dataSource = new MatTableDataSource<ItemTablePrioViewModel>(part);
  }

  onKeyPress(event: KeyboardEvent): boolean {
    const charCode = event.charCode || event.keyCode;
    // Permitir solo los números (0-9)
    if (charCode >= 48 && charCode <= 57) {
      return true;
    }
    return false;  // Evitar otras teclas
  }

  onPaste(event: ClipboardEvent): void {
    event.preventDefault();  // Prevenir el pegado
  }

  backForm() {
    this.location.back();
  }
}
