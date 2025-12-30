import { Component, Inject, OnInit } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { NgxFileDropEntry, FileSystemFileEntry, FileSystemDirectoryEntry } from 'ngx-file-drop';
import { ToastrService } from "ngx-toastr";
import { ModalService } from "src/app/services/modal/modal.service";
import { MonitoreoService } from "src/app/services/monitoreo/monitoreo.service";
import { MatSnackBar } from '@angular/material/snack-bar';

interface Archivo {
  name: string;
  file: File | null;
  opc: string; // 'N' = Nuevo, 'E' = Existente, 'D' = Eliminar
  url?: string;
  index: number;
}

@Component({
    selector: 'app-subir-archivo-ficha-observada',
    templateUrl: './subir-archivo-ficha-observada.component.html',
    styleUrls: ['./subir-archivo-ficha-observada.component.css']
})
export class SubirArchivoFichaObservadaComponent implements OnInit {
    files: NgxFileDropEntry[] = [];
    archivos: Archivo[] = [];
    archivos_eliminar: Archivo[] = [];
    maxArchivos: number = 1;
    url_archivo: string = "";
    
    // Para trackear archivos existentes que serán reemplazados
    archivosReemplazados: number[] = [];

    constructor(public dialogRef: MatDialogRef<SubirArchivoFichaObservadaComponent>,
        private toastr: ToastrService,
        private monitoreoService : MonitoreoService,
        public modalService : ModalService,
        private snackBar: MatSnackBar,
        @Inject(MAT_DIALOG_DATA) public data: any
    ){
        this.archivos = [];
    }
    ngOnInit(): void {
        console.log(this.data)
        // Inicializar con archivos existentes si los hay
        if (this.data.archivosExistentes && this.data.archivosExistentes.length > 0) {
        this.maxArchivos = this.data.archivosExistentes.length;
            // Crear slots para cada archivo existente
            this.data.archivosExistentes.forEach((url: string, index: number) => {
                // const nombreArchivo = this.obtenerNombreDesdeUrl(url);
                const nombreArchivo = "Documento";
                this.archivos.push({
                name: nombreArchivo,
                file: null,
                opc: 'E', // Existente
                url: url,
                index: index
                });
            });
        }
        else {
            // Si no hay archivos existentes, crear un slot vacío
            this.archivos.push({
                name: "",
                file: null,
                opc: 'N',
                index: 0
            });
        }
    }
    obtenerNombreDesdeUrl(url: string): string {
        try {
            const urlObj = new URL(url);
            const pathname = urlObj.pathname;
            const nombreCompleto = pathname.substring(pathname.lastIndexOf('/') + 1);
            // Decodificar URL encoding si es necesario
            return decodeURIComponent(nombreCompleto);
        } catch (e) {
            return `Archivo_${Date.now()}`;
        }
    }
    agregarArchivoASlot(file: File, slotIndex: number) {
        if (this.data.mantenimiento !== 'U') {
        this.toastr.info("El plano ya se encuentra aprobado, no se puede cambiar documento", 'Información');
        return;
        }

        if (file.type !== "application/pdf") {
        this.toastr.info("Se admite únicamente archivo PDF", 'Información');
        return;
        }

        // Verificar tamaño del archivo (opcional, ejemplo: 10MB)
        if (file.size > 10 * 1024 * 1024) {
        this.toastr.info("El archivo no debe superar los 10MB", 'Información');
        return;
        }

        // Si el slot tiene un archivo existente, marcarlo como reemplazado
        if (this.archivos[slotIndex].opc === 'E') {
        this.archivosReemplazados.push(slotIndex);
        }

        this.archivos[slotIndex] = {
        name: file.name,
        file: file,
        opc: 'N', // Nuevo
        index: slotIndex
        };
    }
    uploadFile() {
        // Validar que haya al menos un archivo para subir
        const archivosParaSubir = this.archivos.filter(archivo =>
        (archivo.opc === 'N' && archivo.file) || 
        (archivo.opc === 'E' && archivo.url) ||
        archivo.opc === 'D'
        );

        if (archivosParaSubir.length === 0) {
            this.toastr.info("Debe agregar al menos un archivo", 'Información');
            return;
        }

        this.modalService.showModalLoader(true);

        let archivosFinales: string[] = [];

        if (this.data.archivo_extra) {
            try {
                // Parsear el JSON existente
                let archivoExtraParsed = this.data.archivo_extra;
                
                // Limpiar comillas extras si las hay
                if (archivoExtraParsed.startsWith('"') && archivoExtraParsed.endsWith('"')) {
                    archivoExtraParsed = archivoExtraParsed.substring(1, archivoExtraParsed.length - 1);
                }
                
                const archivoExtraObj = JSON.parse(archivoExtraParsed);
                
                // Obtener archivos existentes según el formato
                if (archivoExtraObj.files && Array.isArray(archivoExtraObj.files)) {
                    archivosFinales = [...archivoExtraObj.files];
                } else if (archivoExtraObj.file && typeof archivoExtraObj.file === 'string') {
                    archivosFinales = [archivoExtraObj.file];
                } else if (Array.isArray(archivoExtraObj)) {
                    archivosFinales = [...archivoExtraObj];
                } else if (archivoExtraObj.url) {
                    archivosFinales = [archivoExtraObj.url];
                }
            } catch (error) {
                // Si no es JSON válido, verificar si es una URL directa
                if (this.isValidUrl(this.data.archivo_extra)) {
                    archivosFinales = [this.data.archivo_extra];
                }
            }
        }

        const archivosAEliminar = this.archivos_eliminar
            .filter(a => a.opc === 'D' && a.url)
            .map(a => a.url!);
        
        archivosFinales = archivosFinales.filter(url => 
            !archivosAEliminar.includes(url)
        );
        
        // Preparar FormData para múltiples archivos
        const formData = new FormData();
        
        // Agregar archivos nuevos
        const archivosNuevos = this.archivos.filter(a => a.opc === 'N' && a.file);
            archivosNuevos.forEach((archivo, index) => {
                if (archivo.file) {
                    formData.append('file', archivo.file, archivo.name);
                }
        });

        // Preparar el request
        let request = {
            cfichacabecera: this.data.cfichacabecera,
            cficha_rpta: this.data.cficha_rpta,
            periodo: this.data.periodo,
            cperfil: this.data.cperfil,
            codlocal: this.data.codlocal,
            dni_director: this.data.dni_director,
            archivosExistentes: archivosFinales,
            totalArchivosActuales: archivosFinales.length
        };

        formData.append('arrayval', JSON.stringify(request));
        
        // Llamar al servicio (necesitarás modificar el endpoint para aceptar múltiples archivos)
        this.monitoreoService.validateDocFichaUploadUgelMant(formData).subscribe(
        result => {
            this.modalService.showModalLoader(false);
            if (result.codigo === 200) {
                this.toastr.success("Archivos guardados correctamente", 'Información');
                this.dialogRef.close(true);
            } else {
                this.toastr.error(result.mensaje || "Error al guardar archivos", 'Información');
            }
        },
        error => {
            this.modalService.showModalLoader(false);
            this.toastr.error("Error en la conexión", 'Información');
        }
        );
    }

    isValidUrl(url: string): boolean {
        try {
            if (!url || typeof url !== 'string' || url.trim() === '') {
                return false;
            }
            
            const cleanUrl = url.trim();
            const urlPattern = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i;
            return urlPattern.test(cleanUrl);
            
        } catch (error) {
            return false;
        }
    }
    dropped(files: NgxFileDropEntry[], slotIndex?: number) {
        if (this.data.mantenimiento !== 'U') {
        this.toastr.info("El plano ya se encuentra aprobado, no se puede cambiar documento", 'Información');
        return;
        }

        for (const droppedFile of files) {
        if (droppedFile.fileEntry.isFile) {
            const fileEntry = droppedFile.fileEntry as FileSystemFileEntry;
            fileEntry.file((file: File) => {
            const index = slotIndex !== undefined ? slotIndex : this.encontrarSlotDisponible();
            
            if (index !== -1) {
                this.agregarArchivoASlot(file, index);
            } else if (this.archivos.length < this.maxArchivos) {
                // Crear nuevo slot si hay capacidad
                this.agregarNuevoSlot();
                const nuevoIndex = this.archivos.length - 1;
                this.agregarArchivoASlot(file, nuevoIndex);
            } else {
                this.toastr.info(`Máximo ${this.maxArchivos} archivos permitidos`, 'Información');
            }
            });
        }
        }
    }

    encontrarSlotDisponible(): number {
        // Buscar primero slots vacíos
        const slotVacio = this.archivos.findIndex(archivo => archivo.opc === 'N' && !archivo.file);
        if (slotVacio !== -1) return slotVacio;
        
        // Si no hay vacíos, usar el último slot
        return this.archivos.length - 1;
    }
    agregarNuevoSlot() {
        if (this.archivos.length < this.maxArchivos) {
            this.archivos.push({
                name: "",
                file: null,
                opc: 'N',
                index: this.archivos.length
            });
        } else {
            this.toastr.info(`Máximo ${this.maxArchivos} archivos permitidos`, 'Información');
        }
    }

    eliminarArchivo(index: number) {
        if (this.data.mantenimiento !== 'U') {
            this.toastr.info("El plano ya se encuentra aprobado, no se puede eliminar", 'Información');
            return;
        }

        const archivo = this.archivos[index];
        
        if (archivo.opc === 'E') {
            // Si es existente, marcarlo para eliminación
            this.archivos[index] = {
                name: "",
                file: null,
                opc: 'D', // Eliminar
                url: archivo.url,
                index: index
            };
        } else if (archivo.opc === 'N' && archivo.file) {
            // Si es nuevo y tiene archivo, eliminar el slot si no es el único
            if (this.archivos.length > 1) {
                this.archivos.splice(index, 1);
                // Reindexar
                this.archivos.forEach((arch, idx) => arch.index = idx);
            } else {
                // Si es el único slot, dejarlo vacío
                this.archivos[index] = {
                name: "",
                file: null,
                opc: 'N',
                index: 0
                };
            }
        }
        this.archivos_eliminar[index] = {
            name: "",
            file: null,
            opc: 'D', // Eliminar
            url: archivo.url,
            index: index
        };
    }
    fileOver(event : any){
    }
    fileLeave(event : any){
    }
    openFileSelectorForSlot(slotIndex: number, openFileSelector: () => void) {
        if (this.data.mantenimiento !== 'U') {
            this.toastr.info("No se puede modificar documentos aprobados", 'Información');
            return;
        }
        openFileSelector();
    }

    // Método para ver archivo existente
    verArchivoExistente(url: string) {
        if (url) {
            window.open(url, '_blank');
        }
    }

    get archivosNuevos(): Archivo[] {
        return this.archivos.filter(a => a.opc === 'N' && a.file !== null);
    }

    get archivosNuevosCount(): number {
        return this.archivosNuevos.length;
    }

    get puedeGuardar(): boolean {
        return this.data.mantenimiento === 'U' && this.archivosNuevosCount > 0;
    }

    get archivosConNombre(): number {
        return this.archivos.filter(a => a.name && a.name.trim() !== '').length;
    }
}