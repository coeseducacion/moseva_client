import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { ToastrService } from 'ngx-toastr';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';

@Component({
  selector: 'app-plano-programacion-view',
  templateUrl: './plano-programacion-view.component.html',
  styleUrls: ['./plano-programacion-view.component.css']
})
export class PlanoProgramacionViewComponent implements OnInit {
  dataSource: MatTableDataSource<any>;
    displayedColumns: string[] = [
        'nro',
        'dispositivo', 
        'unidad_medida',
        'cantidad'];
    firstFormGroup : any;
    listItems : any;
    loadingm : boolean;
    cantidad_plano : number;
    flag_plano : boolean;

  constructor(@Inject(MAT_DIALOG_DATA) public data: any,
      public dialogRef: MatDialogRef<PlanoProgramacionViewComponent>,
      private toastr: ToastrService,
      public modalService : ModalService,
      private monitoreoService : MonitoreoService) { 
        this.dataSource = new MatTableDataSource<any>();
        this.loadingm = true;
        this.cantidad_plano = 0;
        this.flag_plano = true;
      }

  ngOnInit(): void {
    let request = {
            "cpriorizacion" : this.data.cpriorizacion,
            "codlocal" : this.data.codlocal,
            "dni" : this.data.dni_dir
        }
        this.monitoreoService.listaPlano(request).subscribe(result => {
            this.loadingm = false;
            if(result.codigo === 200) {
                this.cantidad_plano = result.result.cantidad;
                this.flag_plano = true;
            }
        }, error => {
            this.toastr.error("Error al traer los datos", 'Error');
        });
  }

}
