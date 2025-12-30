import { animate, style, transition, trigger } from "@angular/animations";
import { Component, Inject, OnInit } from "@angular/core";
import { FormControl } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { ToastrService } from "ngx-toastr";
import { ModalService } from "src/app/services/modal/modal.service";
import { MonitoreoService } from "src/app/services/monitoreo/monitoreo.service";

@Component({
    selector: 'app-aprobacion-doc-ficha',
    templateUrl: './aprobacion-doc-ficha.component.html',
    styleUrls: ['./aprobacion-doc-ficha.component.css'],
    animations: [
        // Definición de la animación de aparición/desaparición
        trigger('fadeInOut', [
          transition(':enter', [ // -> void => *
            style({ opacity: 0, transform: 'translateY(-10px)' }),
            animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ]),
          transition(':leave', [ // -> * => void
            animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' }))
          ])
        ])
      ]
})
export class AprobacionDocFichaComponent implements OnInit {
    estadoComentario = new FormControl('O');
    observacion : string = "";

    constructor(public dialogRef: MatDialogRef<AprobacionDocFichaComponent>,
        private toastr: ToastrService,
        public modalService : ModalService,
        private monitoreoService : MonitoreoService,
        @Inject(MAT_DIALOG_DATA) public data: any
    ){}

    ngOnInit(): void {
    }
    saveAprobacionDoFicha() {
        if(!this.validarVerificacion()) {
            this.toastr.error("Debe ingresar el comentario", 'Error');
            return;
        }
        this.modalService.showModalLoader(true);
        const authuser = this.monitoreoService.getSession();
        let cperfil = 0;
        if(authuser != null){
            cperfil = authuser.cperfil;
        }
        let request : any = {
            opc : this.estadoComentario.value,
            cficha_rpta : this.data.cficha_rpta,
            cfichacabecera : this.data.cfichacabecera,
            observacion : this.estadoComentario.value === 'A'? 'Aprobado' : this.observacion,
            url_archivo : this.data.archivo_extra,
            cperfil : cperfil
        }
        if(this.data.opc ===  "R") {
            this.monitoreoService.validateDocFichaObservacionMant(request).subscribe(result => {
                this.modalService.showModalLoader(false);
                if(result.codigo === 200) {
                    this.toastr.success(result.mensaje, 'Exitoso');
                    this.dialogRef.close(true);
                } else {
                    this.toastr.error(result.mensaje, 'Error');
                }
            }, error => {
                this.toastr.error("Error al observar el archivo", 'Error');
                this.modalService.showModalLoader(false);
            });
        } else if(this.data.opc ===  "O") {
            this.monitoreoService.validateDocFichaObservacionOdenagedMant(request).subscribe(result => {
                this.modalService.showModalLoader(false);
                if(result.codigo === 200) {
                    this.toastr.success(result.mensaje, 'Exitoso');
                    this.dialogRef.close(true);
                } else {
                    this.toastr.error(result.mensaje, 'Error');
                }
            }, error => {
                this.toastr.error("Error al observar el archivo", 'Error');
                this.modalService.showModalLoader(false);
            });
        }
        
    }
    validarVerificacion() : boolean {
        let result : boolean = false;
        if(this.estadoComentario.value === "O") {
            result = this.observacion != "";
        } else  if(this.estadoComentario.value === "A") {
            result = true;
        }
        return result;
    }
}