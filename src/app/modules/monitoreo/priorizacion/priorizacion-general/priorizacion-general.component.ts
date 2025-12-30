import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { GetListFichas } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-ficha-monitoreo/request/list_fichas.request';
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
import { AppConstants } from 'src/app/shared/app.constants';
import { MatDialog } from '@angular/material/dialog';
import { BuscarDniComponent } from '../../ficha_monitoreo/modal/buscar-dni/buscar-dni.component';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ToastrService } from 'ngx-toastr';
import { GenericConfirmComponent } from '../../ficha_monitoreo/modal/generic-confirm/generic-confirm.component';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { ConfirmacionComponent } from 'src/app/modules/territorio/modals/confirmacion/confirmacion.component';
import { saveAs } from 'file-saver';


@Component({
  selector: 'app-priorizacion-general',
  templateUrl: './priorizacion-general.component.html',
  styleUrls: ['./priorizacion-general.component.css']
})
export class PriorizacionGeneralComponent implements OnInit {
  viewModel : any ;
  loading : boolean = true;
  blockmeta : number = 0;
  blockdispo : number = 0;
  cantPriorizados : number = 0;
  listCaracteristica : any;
  totalSize = 0;
  currentPage = 0;
  pageSize = 50;
  blockPrioDispo : boolean = true;
  blockPrioTable: boolean = false;
  blockMasivo : number = 0;
  meta : number;
  metaInicial : number;
  fichaId : number;
  formularioId: Number;
  periodoSelect:boolean;
  listpriorizados:any = [];
  selection = new SelectionModel<ItemCheckPriorizacionViewModel>(true, []);
  displayedColumns: string[] = [
    'opcionedit',
    'numero',
    'codmod',
    'codlocal', 
    'nombreie',
    'nivel_mm',
    'nivel_inun',
    'nivel_inun_fen',
    'nivel_heladas',
    'nivel_friaje',
    'nivel_resil_ll',
    'nivel_resil_hf',
    'nivel_vuln_ll',
    'nivel_vuln_hf',
    'albergue',
    'acceso_agua',
    'acceso_alcantarillado',
    'acceso_electricidad',
    'tiene_internet',
    'tipo_local',
    'categoria_local',
    'tiene_colapso',
    'priorizado',
    'ugel',
    'prio_dispo'
  ];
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
    private homeViewComponentComponent:HomeViewComponentComponent) {
    this.formularioId = 0;
    this.periodoSelect = false;
    this.fichaId = 0;
    this.meta = 0;
    this.metaInicial = 0;
    this.blockdispo = 0;
    this.dataSource = new MatTableDataSource<any>();
    this.paginator = paginator;
  }

  ngOnInit(): void {
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['fichaId']);
      this.fichaId = Number(formularioParms);
    });
    this.cargarParametros();
    this.cargarData();
  }

  cargarParametros() {
    let parametro = new GetParametroRequest();
    parametro.parametros = "CARACT,";
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.listCaracteristica = result.filter(x=>x.dtipo == "CARACT" && x.descripcion != "No aplica" && x.descripcion != "No disponible");
    });
  }

  changeCarac(value : string, row : any) {
    row.caract = value;
    let data = this.dataSource.data.filter(x=>x.codlocal == row.codlocal);
    let codgroup_ant = 0;
    let codcaract_group : string[] = [];
    let count = 0;
    data.forEach(x => {
      let codgroup = data.filter((f:any)=>f.codlocal === x.codlocal && f.caract == x.caract).length > 1 ? 1 : 0;
      if(codgroup === 1 && codcaract_group.indexOf(x.caract) == -1) {
        codcaract_group.push(x.caract);
        count = 1;
      }
      let index = this.dataSource.data.findIndex((f:any) => f.codmodulo == x.codmodulo);
      this.dataSource.data[index].cantidad_capacitados = codgroup == 1 && codcaract_group.indexOf(x.caract)> -1 && count == 0 ? 0 : x.caract == 'Unidocente' || x.caract == 'No aplica' || x.caract == 'No disponible' ? 1 : x.caract == 'Polidocente Multigrado' ? 2 : x.caract == 'Polidocente Completo' ? 3 : x.cantidad_capacitados;
      this.dataSource.data[index].cod_agrupacion = codgroup;
      codgroup_ant = x.cod_agrupacion;
      count = 0;
    })
  }

  cargarData() {
    let source = [this.monitoreoService.brechaPriorizacion(this.fichaId),
      this.monitoreoService.listaPriorizacion(this.fichaId)
    ];
    forkJoin(source).subscribe(result => {
      this.dataSource = new MatTableDataSource<any>();
      this.selection = new SelectionModel<ItemCheckPriorizacionViewModel>(true, []);
      this.loading = false;
      let brecharesult = result[0];
      let listprioresult = result[1];
      this.meta = brecharesult.mensajealt;
      this.blockdispo = brecharesult.codigo;
      this.cantPriorizados = brecharesult.mensajeextra;
      this.metaInicial = brecharesult.mensajealt;
      this.blockmeta = parseInt(brecharesult.mensaje);
      this.viewModel = this.monitorAdapter.GetPriorizadasGeneral(listprioresult);
      this.dataSource = this.viewModel.resultData;
      this.totalSize = listprioresult.length;
      this.listpriorizados = this.dataSource.data;
      this.selection.select(...this.dataSource.data.filter((x:ItemTablePrioViewModel)=>x.cinstitucion > 0));

      const unique = [...new Set(listprioresult.filter((x:any)=>x.cinstitucion === 0).map((item : any) => parseInt(item.tipo_nivel)))];
      let niveles : number[] = [];
      unique.forEach((x:any)=> {
        niveles.push(parseInt(x));
      });
      this.blockMasivo = Math.max(...niveles);
      if([...new Set(this.selection.selected.map((item : any) => parseInt(item.codlocal)))].length == this.meta) {
        this.blockPrioTable = true;
      } else {
        this.blockPrioTable = false;
      }
      this.modalService.showModalLoader(false);
    });
  }

  isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  toggleAllSelection(): void {
    if (this.isAllSelected()) {
        this.selection.clear();
    } else {
        // Solo seleccionar los que no están bloqueados
        const selectableRows = this.dataSource.data.filter(row => 
            !(this.blockMasivo > row.tipo_nivel || 
              (this.blockPrioTable && !this.selection.isSelected(row)) || 
              (this.blockmeta > 0 && !this.selection.isSelected(row)))
        );
        this.selection.select(...selectableRows);
    }
  }
  
  groupCheckLocal(event : any, row : any, flag_envio : number = 0) : boolean {
    let modular_list = flag_envio === 1 ? [] : event.checked ? this.dataSource.data.filter(x=>x.codlocal === row.codlocal) : this.selection.selected.filter(x=>x.codlocal === row.codlocal);
    let local_list = flag_envio === 1 ? [] : event.checked ? [...new Set(this.dataSource.data.filter(x=>x.codlocal === row.codlocal).map((item : any) => parseInt(item.codlocal)))] : [...new Set(this.selection.selected.filter(x=>x.codlocal === row.codlocal).map((item : any) => parseInt(item.codlocal)))];
    let removeSelected = flag_envio === 1 ? [] : event.checked ? this.selection.selected.filter(x=>x.codlocal === row.codlocal) : [];

    removeSelected.forEach(item => {
      const indexSelect = modular_list.findIndex((x:any)=>x.codmodulo === item.codmodulo);
      if(indexSelect != -1) {
        modular_list.splice(indexSelect,1);
      }
    });
    if(event && modular_list.length <= 1)
      this.selection.toggle(row);

    let index = 0;
    if(event.checked) {
      if(modular_list.length > 1 && flag_envio != 1) {
        if(local_list.length + this.countlocal() > this.meta) {
          this.toastr.info("No puede seleccionar el local educativo, debido a que supera la meta", 'Info');
          setTimeout(() => {
            this.selection.deselect(...this.dataSource.data.filter(x=>x.codmodulo == row.codmodulo));
            this.validateBlockNivelPeligro();
          }, 500);
          this.groupCheckLocal({"checked" : true}, row, 1);
          return false;
        }
        let resultAddLocal : boolean = true;
        let checked : boolean = true;
        resultAddLocal = this.groupCheckLocal({"checked" : checked}, row, 1);
        modular_list.filter(x=>x.codmodulo != row.codmodulo).forEach(item => {
          let eventRequest = {
            "checked" : checked
          }
          resultAddLocal = this.groupCheckLocal(eventRequest, item, 1);
          // if(resultAddLocal) {
          //   resultAddLocal = this.groupCheckLocal(eventRequest, item, 1);
          // }
        });
        if(!resultAddLocal) {
          return false
        }
      }
    }
    else {
      if(modular_list.length > 1 && flag_envio != 1) {
        let resultAddLocal : boolean = true;
        modular_list.forEach(item => {
          let eventRequest = {
            "checked" : false
          }
          resultAddLocal = this.groupCheckLocal(eventRequest, item, 1);
          // if(resultAddLocal) {
          //   resultAddLocal = this.groupCheckLocal(eventRequest, item, 1);
          // }
        });
        if(!resultAddLocal)
          return false
      }
    }

    let bolvalidate : boolean = this.validateBlockNivelPeligro();
    return bolvalidate;
  }

  validateBlockNivelPeligro() {
    let result : boolean = true;
    const mapnivelesSelected = [...new Set(this.selection.selected.map((item:any)=>parseInt(item.tipo_nivel)))];
    const minBlock = Math.min(...mapnivelesSelected);
    let countNivelGeneral = [... new Set(this.dataSource.data.filter(x=>x.tipo_nivel === minBlock).map((item : any) => parseInt(item.codlocal)))].length;
    let countNivelSeletced = [...new Set(this.selection.selected.filter(x=>x.tipo_nivel === minBlock).map((item : any) => parseInt(item.codlocal)))].length;

    const mapnivelesGeneral = [...new Set(this.dataSource.data.filter(x=>x.tipo_nivel >= minBlock).map((item:any)=>parseInt(item.tipo_nivel)))];

    mapnivelesGeneral.sort(function(a, b){return b-a}).forEach(x=>{
      if(result) {
        const countNivelGeneral = this.dataSource.data.filter(item=>item.tipo_nivel === x).length;
        const countNivelSeletced = this.selection.selected.filter(item=>item.tipo_nivel === x).length;
        if(minBlock < x && countNivelGeneral !== countNivelSeletced) {
          this.blockMasivo = x;
          result = false;
          return
        }
      }
    })

    if(result) {
      if(countNivelGeneral <= countNivelSeletced) {
        const listDateLow = this.dataSource.data.filter(x=>x.tipo_nivel < minBlock);
        const unique = listDateLow.map((item:any)=>parseInt(item.tipo_nivel));
        const maxBlock = Math.max(...unique);
        this.blockMasivo = maxBlock;
      } else {
        this.blockMasivo = minBlock;
      }
    }
    
    this.selection.deselect(...this.dataSource.data.filter(x=>x.tipo_nivel < this.blockMasivo));
    const unique = [...new Set(this.selection.selected.map((item : any) => parseInt(item.codlocal)))];
    if(unique.length == this.meta) {
      result = false;
      this.blockPrioTable = true;
    } else {
      this.blockPrioTable = false;
    }
    return result;
  }

  saveMetaPriorizacion(meta : number) {
    if(meta === 0 || meta == this.metaInicial) {
      return;
    }
    if(meta < this.countlocal()) {
      this.meta = this.metaInicial;
      this.toastr.info("No puede registrar una meta menor a lo seleccionado", 'Info');
      return;
    }
    if(meta > this.dataSource.data.length) {
      this.meta = this.dataSource.data.length;
      this.saveMetaPriorizacion(this.meta);
      this.toastr.info("La meta no puede ser mayor a la cantidad de niveles disponibles", 'Info');
      return;
    }
    this.modalService.showModalLoader(true);
    let request = {
      "cpriorizacion_conf" : this.fichaId,
      "meta" : this.meta,
      "opc" : "U"
    }
    this.monitoreoService.saveMetaPriorizacion(request).subscribe(result => {
      this.toastr.success("Se actualizó la meta", 'Exitoso');
      this.metaInicial = meta;
      this.meta = meta;
      this.validateBlockNivelPeligro();
      this.modalService.showModalLoader(false);
    }, error =>{
      this.modalService.showModalLoader(false);
    });
  }

  getRiskClass(riskLevel: string): string {
    if (!riskLevel) return '';
    
    const level = riskLevel.toLowerCase();
    
    if (level.includes('alto') || level.includes('alta') || level.includes('high')) {
        return 'alta';
    } else if (level.includes('medio') || level.includes('media') || level.includes('medium')) {
        return 'media';
    } else if (level.includes('bajo') || level.includes('baja') || level.includes('low')) {
        return 'baja';
    }
    
    return ''; // Por defecto
  }

  exportListIE() {
    this.modalService.showModalLoader(true);
    this.monitoreoService.downloadListIEUGEL(this.fichaId,0,0).subscribe((blob:Blob) => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"DescargaListaIE");
    });
  }

  saveCapacitadoPriorizacion(event : any ,row : any) {
    const newValue = (event.target as HTMLInputElement).value;
    if(newValue !== row.cantidad_capacitados)
    row.cantidad_capacitados = newValue;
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

  finalizarPrio() {
    let validateDirector :  boolean = false;
    // this.selection.selected.forEach(item => {
    //   if(item.director.lenght === 0 || item.director === "")
    //     validateDirector = true;      
    // });
    // if(validateDirector)
    // {
    //   this.toastr.info("Falta ingresar el nombre del director", 'Info');
    //   this.modalService.showModalLoader(false);
    //   return
    // }
    if(this.countlocal() == this.meta) {
      let requestDialog = {
        "title" : "Finalizar Priorización",
        "body" : "¿Esta seguro de finalizar la Priorización?",
      }
      const dialogRef = this.dialog.open(GenericConfirmComponent,{
        data: requestDialog
      });
      dialogRef.afterClosed().subscribe(result => {
        if(result){
          this.modalService.showModalLoader(true);
          let request = {
            "cpriorizacion_conf" : this.fichaId,
            "meta" : this.meta,
            "opc" : "F"
          }
          this.monitoreoService.saveMetaPriorizacion(request).subscribe(result => {
            if(result.mensaje === "OK") {
              this.cargarData();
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
    } else {
      this.toastr.info("Necesita completar la meta registrada", 'Info');
      return;
    }
  }

  saveListPriorizacion() {
    let arrayIe : string[] = [];
    this.modalService.showModalLoader(true);
      this.selection.selected.forEach(item => {
        let requestIe : any = {
          "codlocal": item.codlocal,
          "codmodular": item.codmodulo,
          "director": '',
          "dni_director": '',
          "capacitados": '0',
          "caracteristica": '',
        };
        arrayIe.push(requestIe);        
      });
      let request = {
        "fichaId": this.fichaId,
        "data" : arrayIe
      };
      this.monitoreoService.savePriorizacion(request).subscribe(result => {
        if(result.mensaje === "OK"){
          this.cantPriorizados = this.selection.selected.length;
          this.toastr.success("Se registro correctamente", 'Success');
          this.modalService.showModalLoader(false);
        }
      }, error => {
        this.modalService.showModalLoader(false);
      });
  }

  selectPrioDispo(row : any, priorizado : string) {
    let data : any = {};
    data.message = "¿Está seguro de " + (priorizado == "NO" ? " des": "") + "priorizar la Institución Educativa " + row.nombreie +"?";
    data.title = (priorizado == "NO" ? " DES": "") +"PRIORIZAR DISPOSITIVO"
    const dialogRef = this.dialog.open(ConfirmacionComponent,{
      data: data
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        this.modalService.showModalLoader(true);
        let request : any = {};
        request.fichaId = this.fichaId;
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
            "cpriorizacion_conf" : this.fichaId,
            "meta" : this.meta,
            "opc" : "D"
          }
          this.monitoreoService.saveMetaPriorizacion(request).subscribe(result => {
            this.toastr.success("Se finalizó la priorización por dispositivos correctamente", 'Exitoso');
            this.cargarData();
          });
        }
      });
    } else {
      this.toastr.info("No cuenta con Instituciones beneficiadas con dispositivos", 'Información');
    }
    
  }

  countlocal() {
    const unique = [...new Set(this.selection.selected.map((item : any) => parseInt(item.codlocal)))];
    return unique.length;
  }
  countdirector() {
    const data = this.selection.selected.filter(x=>x.dni_director !== "" && x.dni_director !== "00000000");
    const unique = [...new Set(data.map((item : any) => item.dni_director))];
    return unique.length;
  }
  countcapacitados() {
    const sum = this.selection.selected.reduce((s : number, a) => s + parseInt(a.cantidad_capacitados), 0);
    return sum;
  }

  countDispositivos() {
    const count = this.dataSource.data.filter(x=>x.prio_dispositivo === "SI").length;
    return count;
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

  backForm() {
    this.location.back();
  }
}
