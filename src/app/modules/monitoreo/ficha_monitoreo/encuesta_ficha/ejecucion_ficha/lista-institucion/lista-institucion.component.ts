import { AfterViewInit, Component, Input, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ItemTableViewModel } from '../viewmodels/item-table.viewmodel';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ListInstitucionRequest } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-institucion/request/get_institucion.request';
import { MonitoreoAdapter } from 'src/app/adapters/monitoreo/monitoreo.adapter';
import { ListInstitucionResponse } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-institucion/response/list_institucion.response';
import { HomeViewComponentComponent } from '../../../../../home/home-view-component/home-view-component.component';
import { PageEvent } from '@angular/material/paginator'; 
import { ModalService } from 'src/app/services/modal/modal.service';
import { DomSanitizer } from '@angular/platform-browser';
import { Location } from '@angular/common';
import { saveAs } from 'file-saver';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { ListaInstitucionModalComponent } from '../../../modal/ejecucion/lista-institucion-modal/lista-institucion-modal.component';

@Component({
  selector: 'app-lista-institucion',
  templateUrl: './lista-institucion.component.html',
  styleUrls: ['./lista-institucion.component.css'],
  styles:['']
})

export class ListaInstitucionComponent implements OnInit {
  loading:boolean;
  fichaId: Number;
  formularioId: Number;
  pageSize = 50;
  currentPage = 0;
  totalSize = 0;
  array: any;
  displayedColumns: string[] = [
    // 'opcionedit',
    'numero', 
    'estado',
    'dni',
    'codlocal',
    'codmodular',
    'nombre',
    'dre',
    'ugel'];
  dataSource: MatTableDataSource<ItemTableViewModel>;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;

  constructor(paginator: MatPaginator, sort: MatSort,
    private monitoreoService : MonitoreoService,
    private route: ActivatedRoute,
    private monitorAdapter: MonitoreoAdapter,
    private router: Router,
    public modalService : ModalService,
    private sanitizer:DomSanitizer,
    private location: Location,
    public dialog: MatDialog,
    private toastr: ToastrService,
    private homeViewComponentComponent:HomeViewComponentComponent) {
    this.dataSource = new MatTableDataSource<ItemTableViewModel>();
    this.dataSource.paginator = paginator;
    this.paginator = paginator;
    this.fichaId = 0;
    this.loading = true;
    this.formularioId = 0;
   }

  ngOnInit(): void {
    let fichaId:Number = 0;
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['fichaId']);
      fichaId = Number(formularioParms);
      this.fichaId = fichaId;
      
    });
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.cargarData(fichaId);
  }
  cargarData(fichaId: Number) {
    let request = new ListInstitucionRequest();
    request.usuarioId = 0;
    request.fichaId = fichaId;
    this.monitoreoService.listInstituciones(request).subscribe(result => {
      this.loading = false;
      let requestInstituciones:ListInstitucionResponse = new ListInstitucionResponse();
      requestInstituciones = result;
      this.dataSource = this.monitorAdapter.GetInstituciones(requestInstituciones);
      this.dataSource.paginator = this.paginator;
      this.array = result.result;
      this.totalSize = this.array.length;
      this.iterator();
    });
  }

  handlePage(e: any) {
    this.currentPage = e.pageIndex;
    this.pageSize = e.pageSize;
    this.iterator();
  }

  private iterator() {
    const end = (this.currentPage + 1) * this.pageSize;
    const start = this.currentPage * this.pageSize;
    const part = this.array.slice(start, end);
    this.dataSource = new MatTableDataSource<ItemTableViewModel>(part);
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  editarEncuesta(e:any, row: any, mantenimiento: string){
    let requestAnt = {
      cficha : this.fichaId,
      cinstitucion: row.cinstitucion,
      cfichacabecera : row.cfichacabecera,
      codmodular: row.codmodular,
      mantenimiento : mantenimiento
    }

    let requestNew = {
      fichaid : this.fichaId,
      institucionid: row.cinstitucion,
      fichacabeceraid : row.cfichacabecera,
      codmodular: row.codmodular,
      mantenimiento : mantenimiento
    }
    // localStorage.setItem('ficha'+row.cinstitucion.toString(), JSON.stringify(requestAnt));
    localStorage.setItem('ficha'+row.cinstitucion.toString(), JSON.stringify(requestNew));
    // this.router.navigate(['./lista-ficha-monitoreo/'+this.formularioId.toString()+'/ficha-llenado/',row.cinstitucion]);
    this.router.navigate(['./lista-ficha-monitoreo/'+this.formularioId.toString()+'/ficha-encuesta/',row.cinstitucion]);
  }

  exportarEncuesta(e:any, row : any){
    this.modalService.showModalLoader(true);
    let request = {
      fichaid : this.fichaId,
      institucionid: row.cinstitucion,
      fichacabeceraid : row.cfichacabecera,
      codmodular : row.codmodular,
    }
    this.monitoreoService.exportarFicha(request).subscribe((blob:Blob) => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"Ficha_Estado_Situacional_"+row.codlocal+".pdf");
    });
  }
  enviarEncuesta(e:any, row : any){
    const dialogRef = this.dialog.open(ListaInstitucionModalComponent,{
      data: row.correo_dir,
      width: '380px'
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result.isSend){
        row.correo_dir = result.correo;
        this.modalService.showModalLoader(true);
        let request = {
          fichaid : this.fichaId,
          institucionid: row.cinstitucion,
          fichacabeceraid : row.cfichacabecera,
          codmodular : row.codmodular,
          correo_dir: result.correo
        }
        this.monitoreoService.sendFicha(request).subscribe(save => {
          this.modalService.showModalLoader(false);
          if(save.code === 200) {
            row.cantidad_enviados = save.result.mensajealt;
            this.toastr.success(save.result.mensaje, 'Exitoso');
          }
        },
      error => {
        this.modalService.showModalLoader(false);
        this.toastr.info(error.result.mensaje, 'Información');
      });
      }
    });

    
    
  }

  backForm(){
    this.location.back();
  }

}
