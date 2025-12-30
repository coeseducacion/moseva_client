import { Component, Inject, OnInit } from "@angular/core";
import { FormControl, FormGroup } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { MatTableDataSource } from "@angular/material/table";
import { ToastrService } from "ngx-toastr";
import { ModalService } from "src/app/services/modal/modal.service";
import { MonitoreoService } from "src/app/services/monitoreo/monitoreo.service";
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-plano-programacion',
  templateUrl: './plano_programacion.component.html',
  styleUrls: ['./plano_programacion.component.css']
})
export class PlanoProgramacionComponent implements OnInit {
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
    public dialogRef: MatDialogRef<PlanoProgramacionComponent>,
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
    saveFilePlano() {
        this.modalService.showModalLoader(true);
        let request : any =  {
            cpriorizacion : this.data.cpriorizacion,
            cacta_dispositivo : 0,
            dni_director : this.data.dni_dir,
            flag_plano: this.flag_plano ,
            cantidad : this.cantidad_plano
        };
        this.monitoreoService.savePlanoProgramacion(request).subscribe(result => {
            this.modalService.showModalLoader(false);
            if(result.codigo === 200) {
                this.toastr.success("Se guardo exitosamente", 'Exitoso');
                this.dialogRef.close(true);
            } else {
            this.toastr.error(result.mensaje, 'Error');
            }
        }, error => {
            this.toastr.error("Error al guardar", 'Error');
            this.modalService.showModalLoader(false);
        });
    }
    changePlano() {
        if(!this.flag_plano)
            this.cantidad_plano = 0
    }
    getDay() {
        return new Date();
    }
}