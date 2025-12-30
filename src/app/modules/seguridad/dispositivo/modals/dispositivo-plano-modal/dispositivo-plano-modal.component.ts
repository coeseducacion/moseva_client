import { Component, Inject, OnInit } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { NgxFileDropEntry, FileSystemFileEntry, FileSystemDirectoryEntry } from 'ngx-file-drop';
import { ToastrService } from "ngx-toastr";
import { ModalService } from "src/app/services/modal/modal.service";
import { MonitoreoService } from "src/app/services/monitoreo/monitoreo.service";
import { SeguridadService } from "src/app/services/seguridad/seguridad.service";
import { AppConstants } from "src/app/shared/app.constants";

@Component({
    selector: 'app-dispositivo-plano-modal',
    templateUrl: './dispositivo-plano-modal.component.html',
    styleUrls: ['./dispositivo-plano-modal.component.css'],
})
export class DispositivoPlanoModalComponent implements OnInit {
    files: NgxFileDropEntry[] = [];
    fileDocument : any;
    loading : boolean = true;
    cantidad_plano : number;
    fileDelete : any;
    cplano : number;
    url_archivo : string;


    constructor(public dialogRef: MatDialogRef<DispositivoPlanoModalComponent>,
        private toastr: ToastrService,
        public modalService : ModalService,
        private monitoreoService : MonitoreoService,
        private dispositivosService: SeguridadService,
        @Inject(MAT_DIALOG_DATA) public data: any)
    {
        this.fileDocument = {
            name : "",
            file : "",
            opc : ""
        };
        this.fileDelete = [];
        this.cantidad_plano = 0;
        this.cplano = 0;
        this.url_archivo = "";
    }

    ngOnInit(): void {
        let request = {
            "cpriorizacion" : this.data.cpriorizacion,
            "codlocal" : this.data.codlocal,
            "dni" : this.data.dni_director
        }
        this.monitoreoService.listaPlano(request).subscribe(result => {
            this.loading = false;
            if(result.codigo === 200) {
                this.cplano = result.result.cplano;
                this.cantidad_plano = result.result.cantidad;
                this.fileDocument.name = result.result.archivo;
                this.fileDocument.file = "";
                this.fileDocument.opc = "I";
                this.url_archivo = result.result.url_archivo;
            }
        }, error => {
            this.loading = false;
        });
    }

    saveFilePlano() {
        this.modalService.showModalLoader(true);
        const formData = new FormData();
        const authuser = this.monitoreoService.getSession();
        let cperfil = 0;
        if(authuser != null){
            cperfil = authuser.cperfil;
        }
        let request : any =  {
            opc : "U",
            cpriorizacion : this.data.cpriorizacion,
            anio : this.data.anio,
            cacta_dispositivo : this.cplano,
            codigo_local : this.data.codlocal,
            dni_director : this.data.dni_director,
            nombre_archivo : this.fileDocument.name,
            url_archivo : this.url_archivo,
            nombre_archivo_foto : "",
            url_archivo_foto : "",
            observacion : AppConstants.Dispositivos.SubirActa,
            cperfil : cperfil,
            eliminados : this.fileDelete
        };
        let fileUpload = <File>this.fileDocument.file;
        if(this.fileDocument.file !== "")
            formData.append('file',fileUpload,fileUpload.name);
        formData.append('arrayval',JSON.stringify(request));
        this.dispositivosService.savePlanoDispositivo(formData).subscribe(result => {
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
        if(this.url_archivo != "") {
            this.fileDelete.push({
                name : this.url_archivo.split('/')[7] ?? "",
                tipo : "A"
            });
        }
        this.files = [];
        this.fileDocument = {
            name : "",
            file : "",
            opc : "D"
        };
        this.url_archivo = "";
    }

    saveDeleteFile() {
        this.modalService.showModalLoader(true);
        const formData = new FormData();
        const authuser = this.monitoreoService.getSession();
        let cperfil = 0;
        if(authuser != null) {
            cperfil = authuser.cperfil;
        }
        let request : any =  {
            opc : "D",
            cpriorizacion : this.data.cpriorizacion,
            anio : this.data.anio,
            cacta_dispositivo : this.cplano,
            codigo_local : this.data.codlocal,
            dni_director : this.data.dni_director,
            nombre_archivo : this.fileDocument.opc === "D" ? this.url_archivo.split('/')[7] ?? "" : "",
            url_archivo : this.fileDocument.opc === "D" ? this.url_archivo : "",
            nombre_archivo_foto : "",
            url_archivo_foto : "",
            observacion : AppConstants.Dispositivos.EliminarActa,
            cperfil : cperfil,
            eliminados : this.fileDelete
        };
        this.dispositivosService.deletePlanoDispositivo(request).subscribe(result => {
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

    dropped(files: NgxFileDropEntry[]) {
        if(this.data.mantenimiento != 'U') {
            this.toastr.info("El plano ya se encuentra aprobado, no se puede cambiar documento", 'Información');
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
                  this.url_archivo = "";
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
    fileOver(event : any){
    }
    fileLeave(event : any){
    }
}