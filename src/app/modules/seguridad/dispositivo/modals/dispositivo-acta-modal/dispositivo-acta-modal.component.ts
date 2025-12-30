import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { NgxFileDropEntry, FileSystemFileEntry, FileSystemDirectoryEntry } from 'ngx-file-drop';
import { ToastrService } from 'ngx-toastr';
import { MonitoreoAdapter } from 'src/app/adapters/monitoreo/monitoreo.adapter';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { SeguridadService } from 'src/app/services/seguridad/seguridad.service';
import { AppConstants } from 'src/app/shared/app.constants';

@Component({
  selector: 'app-dispositivo-acta-modal',
  templateUrl: './dispositivo-acta-modal.component.html',
  styleUrls: ['./dispositivo-acta-modal.component.css'],
  providers: []
})
export class DispositivoActaModalComponent implements OnInit {
  fileSave : any = {};
  files: NgxFileDropEntry[] = [];
  filesP: NgxFileDropEntry[] = [];
  fileDocument : any;
  filePhoto : any;
  fileDelete : any;
  loading : boolean = true;
  dataSource: MatTableDataSource<any>;
  displayedColumns: string[] = [
    'nro',
    'dispositivo', 
    'unidad_medida',
    'cantidad'];
  firstFormGroup : any;
  arrayDetalleActa : any = [];
  viewModel : any ;

  constructor(public dialogRef: MatDialogRef<DispositivoActaModalComponent>,
    private dispositivosService: SeguridadService,
    private monitoreoService : MonitoreoService,
    private parametroService : ParametroService,
    public modalService : ModalService,
    private monitorAdapter: MonitoreoAdapter,
    private toastr: ToastrService,
    @Inject(MAT_DIALOG_DATA) public data: any) {
      this.dataSource = new MatTableDataSource<any>();
      this.fileDocument = {
        name : "",
        file : "",
        opc : ""
      };
      this.filePhoto = {
        name : "",
        file : "",
        opc : ""
      };
      this.fileDelete = [];
    }

  ngOnInit(): void {
    if(this.data.cacta_dispositivo !== 0) {
      this.dispositivosService.listDetalleActa(this.data.cacta_dispositivo).subscribe(result => {
        this.arrayDetalleActa = result;
        this.cargarData();
      }, error => {
        this.loading = false;
      });
      if(this.data.archivo !== "") {
        this.fileDocument = {
          name : this.data.archivo,
          file : "",
          opc : "I"
        };
      }
      if(this.data.archivo_foto !== "") {
        this.filePhoto = {
          name : this.data.archivo_foto,
          file : "",
          opc : "I"
        };
      }
    } else {
      this.cargarData();
    }
  }

  cargarData() {
    this.parametroService.listDispositivos().subscribe(result => {
      this.loading = false;
      this.viewModel = this.monitorAdapter.GetDispositivosUgel(this.arrayDetalleActa, result);
      this.dataSource = this.viewModel.resultData;
      this.formGroupDocument(result);
    }, error => {
      this.loading = false;
    });
  }

  formGroupDocument(result : any) {
    let group : any ={};
    result.forEach((element : any) => {
      let findDetalle = this.arrayDetalleActa.find((x : any) => x.cdispositivo == element.cdipositivo);
      if(findDetalle == undefined)
        group[element.cdipositivo] = new FormControl({value:0,disabled: true});
      else
        group[element.cdipositivo] = new FormControl({value:findDetalle.cantidad,disabled: true});
    });
    this.firstFormGroup = new FormGroup(group);
  }

  dropped(files: NgxFileDropEntry[]) {
    if(this.data.mantenimiento != 'U') {
      this.toastr.info("El acta ya se encuentra aprobada, no se puede cambiar documento", 'Información');
      return;
    }
    for (const droppedFile of files) {
      if (droppedFile.fileEntry.isFile) {
        const fileEntry = droppedFile.fileEntry as FileSystemFileEntry;
        fileEntry.file((file: File) => {
          if(file.type === "application/pdf")
          {
            this.files = files;
            this.fileDocument = {
              name : file.name,
              file : file,
              opc : ""
            };
            this.data.url_archivo = "";
          }
          else
          {
            this.files = [];
            this.toastr.info("Se admite unicamente archivo PDF", 'Información');
          }
        });
      }
      else
      {
        const fileEntry = droppedFile.fileEntry as FileSystemDirectoryEntry;
      }
    }
  }

  droppedPlano(files: NgxFileDropEntry[]) {
    if(this.data.mantenimiento != 'U') {
      this.toastr.info("El acta ya se encuentra aprobada, no se puede cambiar documento", 'Información');
      return;
    }
    for (const droppedFile of files) {
      if (droppedFile.fileEntry.isFile) {
        const fileEntry = droppedFile.fileEntry as FileSystemFileEntry;
        fileEntry.file((file: File) => {
          if(file.type === "application/pdf")
          {
            this.filesP = files;
            this.filePhoto = {
              name : file.name,
              file : file,
              opc : ""
            };
            this.data.url_archivo_foto = "";
          }
          else
          {
            this.filesP = [];
            this.toastr.info("Se admite unicamente archivo PDF", 'Información');
          }
        });
      }
      else
      {
        const fileEntry = droppedFile.fileEntry as FileSystemDirectoryEntry;
      }
    }
  }

  saveDeleteFile() {
    this.modalService.showModalLoader(true);
    const formData = new FormData();
    const authuser = this.monitoreoService.getSession();
    let cperfil = 0;
    if(authuser != null){
      cperfil = authuser.cperfil;
    }
    let request : any =  {
      opc : "D",
      cpriorizacion : this.data.cpriorizacion,
      anio : this.data.anio,
      cacta_dispositivo : this.data.cacta_dispositivo,
      codigo_local : this.data.codlocal,
      dni_director : this.data.dni_director,
      nombre_archivo : this.fileDocument.opc === "D" ? this.data.url_archivo.split('/')[7] ?? "" : "",
      url_archivo : this.fileDocument.opc === "D" ? this.data.url_archivo : "",
      nombre_archivo_foto : this.filePhoto.opc === "D" ? this.data.url_archivo_foto.split('/')[7] ?? "" : "",
      url_archivo_foto : this.filePhoto.opc === "D" ? this.data.url_archivo_foto : "",
      observacion : AppConstants.Dispositivos.EliminarActa,
      cperfil : cperfil,
      eliminados : this.fileDelete
    };
    this.dispositivosService.deleteFileDispositivo(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.codigo === 200) {
        this.toastr.success(result.mensaje, 'Exitoso');
        this.dialogRef.close(true);
      } else {
        this.toastr.error(result.mensaje, 'Error');
      }
    }, error => {
      this.toastr.error("Error al eliminar el archivo", 'Error');
      this.modalService.showModalLoader(false);
    });
  }
  
  saveFileDispo() {
    this.modalService.showModalLoader(true);
    const formData = new FormData();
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
      nombre_archivo : this.fileDocument.name,
      url_archivo : this.data.url_archivo,
      nombre_archivo_foto : this.filePhoto.name,
      url_archivo_foto : this.data.url_archivo_foto,
      observacion : AppConstants.Dispositivos.SubirActa,
      cperfil : cperfil,
      eliminados : this.fileDelete
    };
    let fileUpload = <File>this.fileDocument.file;
    let fileUploadP = <File>this.filePhoto.file;
    if(this.fileDocument.file !== "")
      formData.append('file',fileUpload,fileUpload.name);
    if(this.filePhoto.file !== "")
      formData.append('file',fileUploadP,fileUploadP.name);
    formData.append('arrayval',JSON.stringify(request));
    this.dispositivosService.saveActaDispositivo(formData).subscribe(result => {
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

  deleteFile() {
    if(this.data.url_archivo != "") {
      this.fileDelete.push({
        name : this.data.url_archivo.split('/')[7] ?? "",
        tipo : "A"
      });
    }
    this.files = [];
    this.fileDocument = {
        name : "",
        file : "",
        opc : "D"
    };
    this.data.url_archivo = "";
  }

  deleteFileP() {
    if(this.data.url_archivo_foto != "") {
      this.fileDelete.push({
        name : this.data.url_archivo_foto.split('/')[7] ?? "",
        tipo: "F"
      });
    }
    this.filesP = [];
    this.filePhoto = {
      name : "",
      file : "",
      opc : "D"
    };
    this.data.url_archivo_foto = "";
  }

  fileOver(event : any){
  }

  fileLeave(event : any){
  }

}
