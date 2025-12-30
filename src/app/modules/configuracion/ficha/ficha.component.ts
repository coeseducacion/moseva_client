import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { GetListFichas } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-ficha-monitoreo/request/list_fichas.request';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { FichaModalComponent } from '../modals/ficha-modal/ficha-modal.component';
import { ToastrService } from 'ngx-toastr';
import { ConfirmacionComponent } from '../../territorio/modals/confirmacion/confirmacion.component';

@Component({
  selector: 'app-ficha',
  templateUrl: './ficha.component.html',
  styleUrls: ['./ficha.component.css']
})
export class FichaComponent implements OnInit {
  cformulario:number;
  loading = true;
  dataSource: MatTableDataSource<any>;
  displayedColumns: string[] = ["opcion","titulo","periodo","estado","inicio","fin"];
  anios : any = [];
  periodoSelected : number;

  constructor(private route: ActivatedRoute,
    private router: Router,
    public modalService : ModalService,
    public dialog: MatDialog,
    private toastr: ToastrService,
    private monitoreoService : MonitoreoService) {
    this.cformulario = 0;
    this.dataSource = new MatTableDataSource<any>();
    this.anios = [];
    this.periodoSelected = new Date().getFullYear();
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    this.cargarData();
  }

  cargarData() {
    let request = new GetListFichas();
    request.cusuario = 0;
    request.cperfil = 0;
    request.fechaini = "01/01/1900";
    request.fechafin = "31/12/2000";
    request.tipo = "A";
    this.monitoreoService.listFichas(request).subscribe(result => {
      this.loading = false;
      const unique = [...new Set(result.map((item:any) => item.periodo))];
      this.anios = unique;
      this.searchFicha();
    });
  }

  searchFicha() {
    this.modalService.showModalLoader(true);
    let request = new GetListFichas();
    request.cusuario = 0;
    request.cperfil = 0;
    request.fechaini = "01/01/"+this.periodoSelected.toString();
    request.fechafin = "31/12/"+this.periodoSelected.toString();
    request.tipo = "L";
    this.monitoreoService.listFichas(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      this.dataSource = new MatTableDataSource<any>(result);
    },error=> {
      this.modalService.showModalLoader(false);
    });
  }

  configAnioBase() {
    const dialogRef = this.dialog.open(FichaModalComponent,{
      data: {}
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        this.searchFicha();
      }
    });
  }

  newFicha() {
    this.router.navigate(['./ficha/'+this.cformulario.toString()+'/ficha-mant/',0]);
  }

  editFicha(row : any) {
    this.router.navigate(['./ficha/'+this.cformulario.toString()+'/ficha-mant/',row.cficha]);
  }

  deleteFicha(row : any) {
    let data : any = {};
    data.message = "¿Está seguro de eliminar el periodo?";
    data.title = "ELIMINACIÓN PERIODO";
    const dialogRef = this.dialog.open(ConfirmacionComponent,{
      data: data
    });

    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        this.modalService.showModalLoader(true);
        let request : any = {};
        request.cficha = row.cficha;
        request.cperfil = 0;
        request.periodo = 0;
        request.opc = "D";
        request.titulo = "";
        request.fifes = "01/01/1900";
        request.fffes = "01/01/1900";
        request.fiprio = "01/01/1900";
        request.ffprio = "01/01/1900";
        request.estado = 0;
        this.monitoreoService.mantFicha(request).subscribe(result => {
          if(result.code === 200) {
            if(result.result.mensaje === "OK") {
              this.cargarData();
              this.toastr.success('Se guardo correctamente!', 'Exitoso');
            } else {
              this.toastr.error(result.result.mensaje, 'Error');
            }
          }
          this.modalService.showModalLoader(false);
        }, error => {
          this.modalService.showModalLoader(false);
          this.toastr.error(error, 'Error');
        });
      }
    });
  }

}
