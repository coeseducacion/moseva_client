import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { SeguridadService } from 'src/app/services/seguridad/seguridad.service';
import { saveAs } from 'file-saver';
import { FormControl, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AppConstants } from 'src/app/shared/app.constants';

@Component({
  selector: 'app-generate-acta-dispositivo',
  templateUrl: './generate-acta-dispositivo.component.html',
  styleUrls: ['./generate-acta-dispositivo.component.css']
})
export class GenerateActaDispositivoComponent implements OnInit {
  loading : boolean = true;
  dataSource: MatTableDataSource<any>;
  displayedColumns: string[] = [
    'nro',
    'dispositivo', 
    'unidad_medida',
    'cantidad'];
  firstFormGroup : any;

  constructor(public dialogRef: MatDialogRef<GenerateActaDispositivoComponent>,
    private dispositivosService: SeguridadService,
    public modalService : ModalService,
    private monitoreoService : MonitoreoService,
    private toastr: ToastrService,
    private parametroService : ParametroService,
    @Inject(MAT_DIALOG_DATA) public data: any) {
      this.dataSource = new MatTableDataSource<any>();
    }

  ngOnInit(): void {
    this.parametroService.listDispositivos().subscribe(result => {
      this.loading = false;
      this.dataSource = new MatTableDataSource<any>(result);
      this.formGroupDocument(result);
    }, error => {
      this.loading = false;
    });
  }

  formGroupDocument(result : any) {
    let group : any ={};
    result.forEach((element : any) => {
      group[element.cdipositivo] = new FormControl(0);
    });
    this.firstFormGroup = new FormGroup(group);
  }

  downloadActa() {
    let detalleActa : any = [];
    Object.entries(this.firstFormGroup.value).forEach(val => {
      if(val[1] != "") {
        detalleActa.push({
          cdispositivo : val[0],
            cantidad : val[1]
        });    
      }
    });
    if(detalleActa.length === 0)
    {
      this.toastr.error("Necesita agregar la cantidad al menos a un registro", 'Error');
      return;
    }
    this.modalService.showModalLoader(true);
    const authuser = this.monitoreoService.getSession();
    let cperfil = 0;
    if(authuser != null){
      cperfil = authuser.cperfil;
    }
    
    let request : any =  {
      opc : this.data.cacta_dispositivo === 0 ? "I" : "U",
      cpriorizacion : this.data.cpriorizacion,
      anio : this.data.anio,
      cacta_dispositivo : this.data.cacta_dispositivo,
      codigo_local : this.data.codlocal,
      dni_director : this.data.dni_director,
      nombre_archivo : "",
      url_archivo : "",
      observacion : AppConstants.Dispositivos.ExportarActa,
      nombre_ie : this.data.nombreie,
      director : this.data.director,
      cperfil : cperfil,
      detalle : detalleActa
    };
    this.dispositivosService.exportActaDispositivo(request).subscribe((blob:Blob) => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"ActaDispositivo.pdf");
      this.dialogRef.close(true);
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }

}
