import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ConfirmacionComponent } from '../../territorio/modals/confirmacion/confirmacion.component';
import { ToastrService } from 'ngx-toastr';
import { MetasModalComponent } from '../modals/metas-modal/metas-modal.component';

@Component({
  selector: 'app-metas',
  templateUrl: './metas.component.html',
  styleUrls: ['./metas.component.css']
})
export class MetasComponent implements OnInit {
  cformulario:number;
  loading = true;
  dataSource: MatTableDataSource<any>;
  displayedColumns: string[] = ["opcion","anio","estado"];

  constructor(private route: ActivatedRoute,
    private router: Router,
    public modalService : ModalService,
    public dialog: MatDialog,
    private toastr: ToastrService,
    private metasService : MetasFisicasService) {
    this.cformulario = 0;
    this.dataSource = new MatTableDataSource<any>();
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    this.cargarData();
  }

  cargarData() {
    let request : any = {};
    this.metasService.listAnioMeta(request).subscribe(result => {
      this.loading = false;
      this.dataSource = new MatTableDataSource<any>(result);
    });
  }

  changeEstado(row : any) {
    let data : any = {};
    data.message = "¿Está seguro de " + (row.estado === 0 ? "aperturar": "cerrar") + " el periodo " + row.periodo +"?";
    data.title = (row.estado === 0 ? "APERTURAR": "CERRAR") +" PERIODO TRIMESTRAL";
    const dialogRef = this.dialog.open(ConfirmacionComponent,{
      data: data
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        row.estado = row.estado === 0 ? 1 : 0;
        this.savePeriodo(row);
      }
    });
  }

  savePeriodo(row : any) {
    let request : any = {};
    request.opc = row.cperiodo_anio === 0 ? "I" : "U";
    request.cperiodo = row.cperiodo_anio;
    request.periodo = row.periodo;
    request.estado = row.estado;
    this.modalService.showModalLoader(true);
    this.metasService.savePeriodo(request).subscribe(result => {
      if(result.mensaje === "OK") {
        this.toastr.success('Se guardo correctamente!', 'Exitoso');
        this.dataSource = new MatTableDataSource<any>();
      } else {
        this.toastr.error(result.mensaje, 'Error');
      }
      this.cargarData();
      this.modalService.showModalLoader(false);
    }, error => {
      this.toastr.error(error, 'Error');
      this.modalService.showModalLoader(false);
    });
  }

  newMeta() {
    const unique = [...new Set(this.dataSource.data.map((item:any) => Number(item.periodo)))];
    const dialogRef = this.dialog.open(MetasModalComponent,{
      data: unique
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        this.cargarData();
      }
    });
  }

  editMeta(row : any) {
    this.router.navigate(['./metas/'+this.cformulario.toString()+'/metas-mant/',row.cperiodo_anio]);
  }

  deleteMeta(row : any) {
    let data : any = {};
    data.message = "¿Está seguro de eliminar el periodo?";
    data.title = "ELIMINACIÓN PERIODO";
    const dialogRef = this.dialog.open(ConfirmacionComponent,{
      data: data
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        let request : any = {};
        request.opc = "D";
        request.cperiodo = row.cperiodo_anio;
        request.periodo = row.periodo;
        request.estado = row.estado;
        this.modalService.showModalLoader(true);
        this.metasService.savePeriodo(request).subscribe(result => {
          if(result.mensaje === "OK") {
            this.toastr.success('Se elimino correctamente!', 'Exitoso');
            this.dataSource = new MatTableDataSource<any>();
          } else {
            this.toastr.error(result.mensaje, 'Error');
          }
          this.cargarData();
          this.modalService.showModalLoader(false);
        }, error => {
          this.toastr.error(error, 'Error');
          this.modalService.showModalLoader(false);
        });
      }
    });
  }

}
