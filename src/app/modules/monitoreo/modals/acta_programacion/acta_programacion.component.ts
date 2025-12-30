import { Component, Inject, OnInit } from "@angular/core";
import { FormControl, FormGroup } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { MatTableDataSource } from "@angular/material/table";
import { ToastrService } from "ngx-toastr";
import { ModalService } from "src/app/services/modal/modal.service";
import { MonitoreoService } from "src/app/services/monitoreo/monitoreo.service";
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-acta-programacion',
  templateUrl: './acta_programacion.component.html',
  styleUrls: ['./acta_programacion.component.css']
})
export class ActaProgramacionComponent implements OnInit {
    dataSource: MatTableDataSource<any>;
    displayedColumns: string[] = [
        'nro',
        'dispositivo', 
        'unidad_medida',
        'cantidad'];
    firstFormGroup : any;
    listItems : any;
    listPlano : any;
    loadingm : boolean;

    constructor(@Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<ActaProgramacionComponent>,
    private toastr: ToastrService,
    public modalService : ModalService,
    private monitoreoService : MonitoreoService) {
        this.dataSource = new MatTableDataSource<any>();
        this.loadingm = true;
        this.listPlano = {};
    }

    ngOnInit(): void {
        this.dataSource = new MatTableDataSource<any>();
        let request = {
            "cpriorizacion" : this.data.cpriorizacion_configuracion,
            "codlocal" : this.data.codlocal,
            "dni" : this.data.dni_dir
        }
        let requestPlano = {
            "cpriorizacion" : this.data.cpriorizacion,
            "codlocal" : this.data.codlocal,
            "dni" : this.data.dni_dir
        }
        let source = [this.monitoreoService.listaActaCantidad(request),
            this.monitoreoService.listaPlano(requestPlano)
        ];
        forkJoin(source).subscribe(result => {
            this.loadingm = false;
            if(result[0].codigo === 200) {
                this.listItems = result[0].result;
                this.dataSource = new MatTableDataSource<any>(result[0].result);
                this.formGroupDocument(result[0].result);
            }
            if(result[1].codigo === 200) {
                this.listPlano = result[1].result;
            }
        });
    }
    formGroupDocument(result : any) {
        let group : any ={};
        result.forEach((element : any) => {
            group[element.cdispositivo] = new FormControl({value: element.cantidad, disabled: !this.data.flag_habilitado});
        });
        this.firstFormGroup = new FormGroup(group);
    }
    saveFileActa() {
        this.modalService.showModalLoader(true);
        /*temporal*/
        let detalleActa : any = [];
        Object.entries(this.firstFormGroup.value).forEach(val => {
            if(val[1] != "" || val[1] != "0") {
            detalleActa.push({
                cdispositivo : val[0],
                cantidad : val[1]
            });
            }
        });
        if(detalleActa.length === 0)
        {
            this.modalService.showModalLoader(false);
            this.toastr.error("Necesita agregar la cantidad al menos a un registro", 'Error');
            return;
        }
        /*temporal*/
        const formData = new FormData();
        const authuser = this.monitoreoService.getSession();
        let cperfil = 0;
        if(authuser != null){
            cperfil = authuser.cperfil;
        }
        let request : any =  {
            opc : "P",
            cpriorizacion : this.data.cpriorizacion,
            anio : 0,
            cacta_dispositivo : 0,
            codigo_local : this.data.codlocal,
            dni_director : this.data.dni_dir,
            nombre_archivo : "",
            url_archivo : "",
            observacion : "",
            cperfil : cperfil,
            detalle : detalleActa,
            url_archivo_foto : "",
            nombre_archivo_foto : ""
        };
        this.monitoreoService.saveActaCantidad(request).subscribe(result => {
            this.modalService.showModalLoader(false);
            if(result.codigo === 200) {
            this.toastr.success(result.mensaje, 'Exitoso');
            this.dialogRef.close(true);
            } else {
            this.toastr.error(result.mensaje, 'Error');
            }
        }, error => {
            this.toastr.error("Error al guardar", 'Error');
            this.modalService.showModalLoader(false);
        });
    }
    getDay() {
        return new Date();
    }
}