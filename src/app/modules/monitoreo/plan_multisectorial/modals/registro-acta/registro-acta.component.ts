import { Component, OnInit, Inject } from '@angular/core';
import { MatDialog, MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import { ItemTableActasViewModel } from '../../../ficha_monitoreo/encuesta_ficha/ejecucion_ficha/viewmodels/item-table-actas.viewmodel';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ListSaveInstitucionPlanMultRequest } from 'src/app/agents/monitoreo/plan_multisectorial/actas/request/get_save_institucion_plan_mult.request';
import { ModalService } from 'src/app/services/modal/modal.service';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-registro-acta',
  templateUrl: './registro-acta.component.html',
  styleUrls: ['./registro-acta.component.css']
})
export class RegistroActaComponent implements OnInit {
  selectedFile : any;
  uploadFile : any = null;

  constructor(public dialogRef: MatDialogRef<RegistroActaComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ItemTableActasViewModel,
    private monitoreoService : MonitoreoService,
    public modalService : ModalService,
    private sanitizer:DomSanitizer) {
    }

  ngOnInit(): void {
  }

  onFileSelected(event: any) {
    if(event.target.files.length > 0) {
      this.selectedFile = event.target.files[0] ?? null;
      if(this.selectedFile.type === "application/pdf") {
        this.data.nombre_archivo = this.selectedFile.name;
      } else {
        this.data.nombre_archivo = null;
        this.selectedFile = null;
      }
    } else {
      this.selectedFile = null;
    }
  }

  onNoClick(): void {
    if(this.selectedFile == null || this.selectedFile.length === 0 || this.uploadFile === null || this.uploadFile === undefined){
      return;
     }
    let fileUpload = <File>this.selectedFile;
    const formData = new FormData();
    formData.append('file',fileUpload,fileUpload.name);
    formData.append('ruta',this.uploadFile.mensaje);
    if (this.uploadFile.mensajealt === 0 && this.uploadFile.mensaje != "") {
      this.monitoreoService.deleteActa(formData).subscribe(result => {
      });
    }
    this.dialogRef.close();
  }
  uploadActa(){
    this.modalService.showModalLoader(true);
    if(this.selectedFile.length === 0){
     return;
    }
    let fileUpload = <File>this.selectedFile;
    const formData = new FormData();
    formData.append('file',fileUpload,fileUpload.name);
    formData.append('cplan',this.data.cplan);
    formData.append('codlocal',this.data.codlocal);
    formData.append('cdetalle',this.data.cdetalle);
    formData.append('cperiodo',this.data.anio);
    formData.append('tipokit',this.data.estado_cambio);
    this.monitoreoService.uploadActa(formData).subscribe(result => {
      this.modalService.showModalLoader(false);
      if (result.code === 200) {
        // this.data.url_archivo = this.sanitizer.bypassSecurityTrustResourceUrl(result.result[0].mensaje);
        this.data.url_archivo = result.result[0].mensaje;
        this.uploadFile = result.result[0];
      }
    });
  }
  SaveDatosActa(acta : any) {
    this.modalService.showModalLoader(true);
    let request = new ListSaveInstitucionPlanMultRequest();
    request = acta;
    request.mantenimiento = acta.mantenimiento == "C"? "C": acta.cplan > 0 ? "U" : "I";
    if(this.uploadFile != null){
      request.url_archivo = this.uploadFile.mensaje;
      this.uploadFile.mensajealt = 1;
    }
    this.monitoreoService.saveActasPlanMult(acta).subscribe(result=>{
      this.modalService.showModalLoader(false);
    });
  }
  sanitize(url:string) {
    if(url!=""){
      return this.sanitizer.bypassSecurityTrustResourceUrl(url);
    }else {
      return url;
    }
  }

}
