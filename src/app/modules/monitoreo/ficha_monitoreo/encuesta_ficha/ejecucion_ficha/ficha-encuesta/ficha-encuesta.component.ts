import { Component, OnInit } from "@angular/core";
import { ListFichaEditViewmodel } from "../viewmodels/list-ficha-edit.viewmodel";
import { ActivatedRoute, Router } from "@angular/router";
import { Location } from '@angular/common';
import { MonitoreoService } from "src/app/services/monitoreo/monitoreo.service";
import { FormBuilder, FormControl, FormGroup, Validators } from "@angular/forms";
import { ListFichaBodyRequest } from "src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-llenado/request/list-ficha-body.request";
import { MatDialog } from "@angular/material/dialog";
import { FichaLlenadoModalComponent } from "../../../modal/ejecucion/ficha-llenado-modal/ficha-llenado-modal.component";
import { ModalService } from "src/app/services/modal/modal.service";
import { ListSaveCabeceraRequest } from "src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-llenado/request/list-save-cabecera.request";
import { ToastrService } from "ngx-toastr";
import * as moment from 'moment';
import { trigger, transition, style, animate } from '@angular/animations';
import { catchError, switchMap, tap } from "rxjs/operators";
import { Observable, of } from "rxjs";
import { ConfirmFichaComponent } from "src/app/modules/monitoreo/modals/confirm-ficha/confirm-ficha.component";

@Component({
    selector: 'app-ficha-encuesta',
    templateUrl: './ficha-encuesta.component.html',
    styleUrls: ['./ficha-encuesta.component.css'],
    animations: [
        trigger('blockTransition', [
            transition(':enter', [
                style({ opacity: 0, transform: 'translateY(10px)' }),
                animate('350ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
            ]),
            transition(':leave', [
                style({ position: 'absolute', width: '100%' }),
                animate('200ms ease-in', style({ opacity: 0 }))
            ])
        ])
    ]
})
export class FichaEncuestaComponent implements OnInit {
    loading : boolean;
    formularioId: number;
    fichaEdit: ListFichaEditViewmodel;
    institucionId : number;
    edicion : boolean = true;
    datosGenerales : any;
    bodyFicha : any;
    bodyTitulo : any;
    lstbloque : any;
    datosGeneralesFormGroup : FormGroup;
    respuestaFormGroup : FormGroup;
    currentBlockIndex: number = 0;
    fileNames: { [key: string]: string } = {};
    selectedFiles: { [key: string]: File } = {};

    // ***** CAMBIO 1: Añadir un mapa para rastrear a qué bloque pertenece cada pregunta/alternativa *****
    private controlToBlockMap = new Map<string, any>();

constructor(private route: ActivatedRoute,
    private monitoreoService : MonitoreoService,
    private location: Location,
    private fb: FormBuilder,
    public dialog: MatDialog,
    public modalService : ModalService,
    private toastr: ToastrService,
    private router: Router
){
    this.loading = true;
    this.formularioId = 0;
    this.fichaEdit = new ListFichaEditViewmodel();
    this.institucionId = 0;
    this.datosGenerales = {};
    this.bodyFicha = [];
    this.bodyTitulo = [];
    this.lstbloque = [];
    //
     this.route.params.subscribe(params =>{
        let formularioParms : string = String(params['institucionId']);
        this.institucionId = Number(formularioParms);
    });
    //
    const fichaEdit = localStorage.getItem('ficha'+this.institucionId.toString());
    if(fichaEdit != null) {
        this.fichaEdit = JSON.parse(fichaEdit);
    }
    this.edicion = this.fichaEdit.mantenimiento == "U" ? true : false;
    //
    this.datosGeneralesFormGroup = this.fb.group({
        fvisitas: [{value:'',disabled: !this.edicion}],
        fvisitastr: [''],
        cfichacabecera:[0],
        cficha:[this.fichaEdit.fichaid],
        cinstitucion:[this.fichaEdit.institucionid],
        codmodular:[this.fichaEdit.codmodular],
        nombre:[''],
        cdre:[0],
        cugel:[0],
        nivel_turno:[''],
        nivel_modalidad:[''],
        cant_hombres:[''],
        cant_mujeres:[''],
        cant_alumnos:[''],
        ccaracteristica:[''],
        cmodalidades:[''],
        cturnos:[''],
        cdepartamento:[0],
        cprovincia:[0],
        cdistrito:[0],
        c_centro_poblado:[0],
        cniveles:[''],
        nombres_dir: [{value:'',disabled: !this.edicion}, Validators.required],
        correo_dir: [{value:'',disabled: !this.edicion}, [Validators.required,Validators.pattern(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/)]],
        dni_dir: [{value:'',disabled: !this.edicion}, [Validators.required,Validators.pattern("^[0-9]*$"),Validators.minLength(8)]],
        celular_dir: [{value:'',disabled: !this.edicion}],
        nombres_grd: [{value:'',disabled: !this.edicion}],
        correo_grd: [{value:'',disabled: !this.edicion}],
        dni_grd: [{value:'',disabled: !this.edicion}],
        celular_grd: [{value:'',disabled: !this.edicion}],
        tiempocargo_dir_anio:[0],
        tiempocargo_dir_mes:[0],
        tiempocargo_grd_anio:[0],
        tiempocargo_grd_mes:[0],
        cant_alum_mayor:[0],
        cniveles_prof:[''],
        cmodalidades_prof:[''],
        nivel_modalidad_prof:[''],
        cant_profesores:[0],
        ccondicion_dir:[0],
        ccondicion_grd:[0],
        mantenimiento: [this.fichaEdit.mantenimiento],
        t_docentes: [0],
        total_otros: [0],
        cusuario: [0]
    });
    this.respuestaFormGroup = this.fb.group({});
}
    ngOnInit(): void {
        this.loading = false;
        this.cargarDatos();
    }

    cargarDatos() {
        let request : ListFichaBodyRequest = new ListFichaBodyRequest();
        request.cficha = this.fichaEdit.fichaid;
        request.cinstitucion = this.fichaEdit.institucionid;
        request.cfichacabecera = this.fichaEdit.fichacabeceraid;
        this.monitoreoService.listDatosGenerales(this.fichaEdit).subscribe({
            next: res => {
                if(res.code === 200) {
                    this.datosGenerales = res.result;
                    this.updateDatosGenerales(res.result);
                }
                else {
                    alert(res.message)
                }
            },
            error: error => {
                this.loading = false;
            },
            complete: () => {
                this.loading = false;
            }
        });
        this.monitoreoService.listBodyFicha(request).subscribe({
            next: res => {
                if(res.code === 200) {
                    this.bodyFicha = res.lstPregunta;
                    this.parseMultiExtraDescriptions();
                    this.bodyTitulo = res.lstPregunta.filter((x:any) => x.tipo === 1);
                    this.lstbloque = [...new Set(res.lstPregunta.map((item: any) => item.bloque))];
                    this.construirRespuestaFormGroup();
                }
                else {
                    alert(res.message)
                }
            },
            error: error => {
                this.loading = false;
            },
            complete: () => {
                this.loading = false;
            }
        });
    }

    private parseMultiExtraDescriptions(): void {
        this.bodyFicha.forEach((item: any) => {
            if (item.lstAlternativa) {
                item.lstAlternativa.forEach((alt: any) => {
                    const extraDescription = alt.lstRespuesta?.descripcion_extra;

                    if (extraDescription && extraDescription.trim().startsWith('{')) {
                        try {
                            const parsedData = JSON.parse(extraDescription);
                            alt.lstRespuesta.descripcion_extra_parsed = parsedData;
                        } catch (e) {
                            console.error('Error parsing extra description JSON:', extraDescription, e);
                            alt.lstRespuesta.descripcion_extra_parsed = {}; // Asignamos un objeto vacío
                        }
                    } 
                    else if (extraDescription) {
                        alt.lstRespuesta.descripcion_extra_parsed = {
                            text: '', // No hay texto
                            file: extraDescription // El string completo es el archivo
                        };
                    }
                });
            }
        });
    }

    getCurrentBlockId(): any {
        if (!this.lstbloque || this.lstbloque.length === 0) return null;
        return this.lstbloque[this.currentBlockIndex];
    }

    isFirstBlock(): boolean {
        return this.currentBlockIndex === 0;
    }

    isLastBlock(): boolean {
        if (!this.lstbloque || this.lstbloque.length === 0) return true;
        return this.currentBlockIndex === this.lstbloque.length - 1;
    }

    prevBlock() {
        if (this.isCurrentBlockDirty()) {
            this.promptToSave('prev');
        } else {
            this.proceedToPrevBlock();
        }
    }

    nextBlock() {
        if (this.isCurrentBlockDirty()) {
            this.promptToSave('next');
        } else {
            this.proceedToNextBlock();
        }
    }

    private proceedToPrevBlock(): void {
        if (this.currentBlockIndex > 0) {
            this.currentBlockIndex--;
            window.scrollTo(0, 0);
        }
    }

    // ***** NUEVA FUNCIÓN: Lógica de navegación real *****
    private proceedToNextBlock(): void {
        if (this.currentBlockIndex < this.lstbloque.length - 1) {
            this.currentBlockIndex++;
            window.scrollTo(0, 0);
        }
    }

    // ***** NUEVA FUNCIÓN: Muestra el diálogo de advertencia *****
    private promptToSave(direction: 'next' | 'prev'): void {
        const dialogRef = this.dialog.open(ConfirmFichaComponent, {
            width: '480px', // Un poco más ancho para que respire el diseño
            panelClass: 'custom-save-dialog-container', 
            backdropClass: 'custom-dialog-backdrop',
            data: {
                title: 'Cambios sin Guardar',
                message: 'Has realizado cambios en este bloque. ¿Deseas guardarlos antes de continuar?'
            },
            disableClose: true
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result === 'save') {
                // El usuario quiere guardar y continuar
                this.saveCurrentBlockData().subscribe(success => {
                    if (success) {
                        // Solo navega si el guardado fue exitoso
                        direction === 'next' ? this.proceedToNextBlock() : this.proceedToPrevBlock();
                    }
                });
            } else if (result === 'discard') {
                // El usuario quiere continuar sin guardar
                this.resetCurrentBlockDirtyState(); // Limpiamos el estado para evitar futuras advertencias
                direction === 'next' ? this.proceedToNextBlock() : this.proceedToPrevBlock();
            }
            // Si el resultado es 'cancel' o undefined, no hace nada y se queda en el bloque actual.
        });
    }

    // ***** MODIFICADO: Renombrado de SaveDatos a un nombre que indica que es por un clic *****
    // El botón flotante ahora llamará a esta función.
    onSaveButtonClick(): void {
        this.saveCurrentBlockData().subscribe();
    }

    // ***** NUEVA FUNCIÓN REFACTORIZADA: Lógica de guardado centralizada que devuelve un Observable *****
    private saveCurrentBlockData(): Observable<boolean> {
        this.modalService.showModalLoader(true);
        const currentBlockId = this.getCurrentBlockId();

        if (currentBlockId === null) {
            this.toastr.error('No se pudo identificar el bloque actual.', 'Error');
            this.modalService.showModalLoader(false);
            return of(false);
        }
        
        // Valida y guarda los datos generales si estamos en el primer bloque o si es necesario
        if (this.currentBlockIndex === 0 && !this.datosGeneralesFormGroup.valid) {
            this.modalService.showModalLoader(false);
            this.toastr.warning('Por favor, complete los datos de la sección introductoria.', 'Atención');
            return of(false);
        }

        let formulario: ListSaveCabeceraRequest = this.datosGeneralesFormGroup.getRawValue();

        return this.monitoreoService.saveDatosGenerlesFicha(formulario).pipe(
            switchMap(result => {
                if (result.code == 200) {
                    if (result.result.length > 0 && result.result[0].codigo === 0) {
                        this.modalService.showModalLoader(false);
                        this.toastr.info(result.result[0].mensaje, 'Error');
                        return of(false); // Indica fallo
                    }
                    
                    // Actualiza datos locales
                    const cabeceraId = result.result[0].codigo;
                    this.fichaEdit.fichacabeceraid = cabeceraId;
                    localStorage.setItem('ficha'+this.fichaEdit.institucionid.toString(), JSON.stringify(this.fichaEdit));
                    this.datosGeneralesFormGroup.controls['cfichacabecera'].setValue(cabeceraId);
                    this.datosGeneralesFormGroup.controls['mantenimiento'].setValue('U');
                    this.datosGeneralesFormGroup.markAsPristine(); // Marcar como no modificado

                    // Ahora guarda las respuestas del bloque
                    return this.saveRespuestasBlock(currentBlockId);

                } else {
                    this.modalService.showModalLoader(false);
                    this.toastr.error(result.message,"Error");
                    return of(false); // Indica fallo
                }
            }),
            catchError(error => {
                this.modalService.showModalLoader(false);
                this.toastr.error('Ocurrió un error al guardar los datos generales.', 'Error');
                return of(false); // Indica fallo
            })
        );
    }
    
    // ***** NUEVA FUNCIÓN: Lógica de guardado de respuestas que devuelve un Observable *****
    // (Extraída de la antigua función SaveRespuestas)
    private saveRespuestasBlock(currentBlockId: any): Observable<boolean> {
        const formData = this.prepareFormDataForBlock(currentBlockId);

        return this.monitoreoService.saveFicha(formData).pipe(
            tap((result:any) => {
                this.modalService.showModalLoader(false);
                if (result.code == 200 && result.result.length > 0) {
                    if (result.result[0].codigo === 0) {
                        this.toastr.info(result.result[0].mensaje, 'Error');
                    } else {
                        this.toastr.success('Bloque guardado correctamente!', 'Exitoso');
                        this.respuestaFormGroup.markAsPristine(); // Marcar todo como no modificado
                        
                        Object.keys(this.selectedFiles).forEach(key => {
                            const fileBaseId = key.split('_')[0];
                            if (this.controlToBlockMap.get(fileBaseId) === currentBlockId) {
                                delete this.selectedFiles[key];
                                delete this.fileNames[key];
                            }
                        });
                        this.cargarDatos(); // Recargar datos
                    }
                } else {
                    this.toastr.error(result.message || 'Error al guardar las respuestas.', 'Error');
                }
            }),
            switchMap((result:any) => {
                const success = result.code == 200 && result.result.length > 0 && result.result[0].codigo !== 0;
                return of(success);
            }),
            catchError(err => {
                this.modalService.showModalLoader(false);
                this.toastr.error('Ocurrió un error en la comunicación con el servidor.', 'Error de Red');
                return of(false);
            })
        );
    }

    // private saveRespuestasBlock(currentBlockId: any): Observable<boolean> {
    //     const formData = this.prepareFormDataForBlock(currentBlockId);

    //     return this.monitoreoService.saveFicha(formData).pipe(
    //         tap(result => {
    //             this.modalService.showModalLoader(false);
    //             if (result.code == 200 && result.result.length > 0) {
    //                 if (result.result[0].codigo === 0) {
    //                     this.toastr.info(result.result[0].mensaje, 'Error');
    //                 } else {
    //                     this.toastr.success('Bloque guardado correctamente!', 'Exitoso');
    //                     this.respuestaFormGroup.markAsPristine(); // Marcar todo como no modificado
                        
    //                     Object.keys(this.selectedFiles).forEach(key => {
    //                         const fileBaseId = key.split('_')[0];
    //                         if (this.controlToBlockMap.get(fileBaseId) === currentBlockId) {
    //                             delete this.selectedFiles[key];
    //                             delete this.fileNames[key];
    //                         }
    //                     });
    //                     this.cargarDatos(); // Recargar datos
    //                 }
    //             } else {
    //                 this.toastr.error(result.message || 'Error al guardar las respuestas.', 'Error');
    //             }
    //         }),
    //         switchMap(result => {
    //             const success = result.code == 200 && result.result.length > 0 && result.result[0].codigo !== 0;
    //             return of(success);
    //         }),
    //         catchError(err => {
    //             this.modalService.showModalLoader(false);
    //             this.toastr.error('Ocurrió un error en la comunicación con el servidor.', 'Error de Red');
    //             return of(false);
    //         })
    //     );
    // }

    // ***** NUEVA FUNCIÓN AUXILIAR: Prepara el FormData para desacoplar la lógica *****
    private prepareFormDataForBlock(currentBlockId: any): FormData {
        const formValues = this.respuestaFormGroup.getRawValue();
        let arrayValor: any[] = [];

        // Construir arrayValor (mantener tu código existente)
        Object.entries(formValues).forEach(([key, value]) => {
            if (key.includes('_extra')) {
                return;
            }
            const baseId = key.split('_')[0];
            if (this.controlToBlockMap.get(baseId) !== currentBlockId) {
                return;
            }
            if (key.includes('_radio') && value !== "" && value !== null) {
                arrayValor.push({ respuesta: String(value), descripcion: "", descripcionextra: "" });
            } 
            else if (key.includes('_checkbox') && value === true) {
                arrayValor.push({ respuesta: baseId, descripcion: "", descripcionextra: "" });
            }
        });

        // --- LÓGICA MEJORADA PARA DATOS EXTRA CON MÚLTIPLES ARCHIVOS ---
        const extraDataCollector = new Map<string, any>();
        
        Object.entries(formValues).forEach(([key, value]) => {
            if (!key.includes('_extra') || value === "" || value === null) {
                return;
            }
            
            const keyParts = key.split('_');
            const baseId = keyParts[0];
            const extraType = keyParts[1]; // 'text' o 'file'

            if (this.controlToBlockMap.get(baseId) !== currentBlockId) {
                return;
            }

            if (!extraDataCollector.has(baseId)) {
                extraDataCollector.set(baseId, {});
            }
            const extraObject = extraDataCollector.get(baseId);

            // Determinar si hay un índice (lo que indica múltiples inputs del mismo tipo)
            const index = keyParts.length > 3 ? parseInt(keyParts[3], 10) : -1;

            if (extraType === 'text') {
                if (index !== -1) { // Múltiples campos de texto
                    if (!extraObject.texts) extraObject.texts = [];
                    // Asegurar que el array tenga la longitud necesaria
                    while (extraObject.texts.length <= index) extraObject.texts.push('');
                    extraObject.texts[index] = String(value);
                } else { // Un solo campo de texto
                    extraObject.text = String(value);
                }
            }
            else if (extraType === 'file') {
                 if (index !== -1) { // Múltiples campos de archivo
                    if (!extraObject.files) extraObject.files = [];
                    while (extraObject.files.length <= index) extraObject.files.push('');
                    extraObject.files[index] = String(value);
                } else { // Un solo campo de archivo
                    extraObject.file = String(value);
                }
            }
        });

        // Aplicar los datos extra a las respuestas
        extraDataCollector.forEach((extraObject, baseId) => {
            const targetIndex = arrayValor.findIndex((r: any) => r.respuesta === baseId);
            if (targetIndex !== -1) {
                if(Object.keys(extraObject).length > 0) {
                    arrayValor[targetIndex].descripcionextra = JSON.stringify(extraObject);
                }
            }
        });

        // Preparar FormData
        const formData = new FormData();
        let request: any = {
            cfichacabecera: this.fichaEdit.fichacabeceraid,
            cficha: this.fichaEdit.fichaid,
            cinstitucion: this.fichaEdit.institucionid,
            tipo: currentBlockId,
            arrayrpta: arrayValor,
            cmodulos: this.fichaEdit.codmodular
        };
        
        formData.append('arrayval', JSON.stringify(request));
        
        // Adjuntar archivos seleccionados - IMPORTANTE: mantener el nombre original
        Object.entries(this.selectedFiles).forEach(([uniqueKey, file]) => {
            const baseId = uniqueKey.split('_')[0];
            if (this.controlToBlockMap.get(baseId) === currentBlockId) {
                formData.append('file', file, file.name);
            }
        });

        return formData;
    }

    //actualizado
    private construirRespuestaFormGroup() {
        const group: { [key: string]: any } = {};
        this.controlToBlockMap.clear();
        const processedRadioQuestionIds = new Set<number>();

        this.bodyFicha.forEach((item: any) => {
            if (!item.lstAlternativa || item.lstAlternativa.length === 0) {
                return;
            }

            item.lstAlternativa.forEach((element: any) => {
                if (element.tipo_alt === 'radio') {
                    const cpregunta = item.cpregunta;
                    if (!processedRadioQuestionIds.has(cpregunta)) {
                        processedRadioQuestionIds.add(cpregunta);
                        const controlName = cpregunta.toString() + '_radio';
                        const validators = element.campo_requerido ? [Validators.required] : [];
                        const savedAnswer = item.lstAlternativa.find((alt: any) => alt.lstRespuesta != null);
                        const initialValue = savedAnswer ? savedAnswer.lstRespuesta.cficha_alt : '';
                        group[controlName] = new FormControl({ value: initialValue, disabled: !this.edicion }, validators);
                        this.controlToBlockMap.set(cpregunta.toString(), item.bloque);
                    }
                }
                else if (element.tipo_alt === 'checkbox' || element.tipo_alt === 'text') {
                    const cpreguntaAlt = element.cficha_alt;
                    const controlName = (element.tipo_alt === 'checkbox') 
                        ? cpreguntaAlt.toString() + '_checkbox'
                        : cpreguntaAlt.toString();
                    
                    // INICIALIZAR CON VALIDACIÓN SI ES REQUERIDO
                    const validators = element.campo_requerido 
                        ? (element.tipo_alt === 'checkbox' ? [Validators.requiredTrue] : [Validators.required])
                        : [];
                        
                    let initialValue: any = (element.tipo_alt === 'checkbox') 
                        ? element.lstRespuesta != null 
                        : element.lstRespuesta?.descripcion || '';
                        
                    group[controlName] = new FormControl({ value: initialValue, disabled: !this.edicion }, validators);
                    this.controlToBlockMap.set(cpreguntaAlt.toString(), item.bloque);
                }

                // Campos extra (sin validadores iniciales - se aplicarán dinámicamente)
                if (element.tiene_alt_extra === 'S') {
                    const cpreguntaAlt = element.cficha_alt;
                    this.controlToBlockMap.set(cpreguntaAlt.toString(), item.bloque);

                    const tipos = this.getTipos(element.tipo_alt_extra);
                    let textCounter = 0;
                    let fileCounter = 0;
                    const fileCount = tipos.filter(t => t === 'file').length;
                    
                    tipos.forEach((tipo: string) => {
                        let controlName = '';
                        let initialValue = '';
                        const parsedData = element.lstRespuesta?.descripcion_extra_parsed;

                        if (tipo === 'text') {
                            const textCount = tipos.filter(t => t === 'text').length;
                            const controlSuffix = textCount > 1 ? `_${textCounter}` : '';
                            controlName = `${cpreguntaAlt}_text_extra${controlSuffix}`;
                            
                            if (parsedData) {
                                initialValue = (textCount > 1) 
                                    ? (parsedData.texts?.[textCounter] || '')
                                    : (parsedData.text || '');
                            }
                            textCounter++;
                        } 
                        else if (tipo === 'file') {
                            const fileCount = tipos.filter(t => t === 'file').length;
                            const controlSuffix = fileCount > 1 ? `_${fileCounter}` : '';
                            controlName = `${cpreguntaAlt}_file_extra${controlSuffix}`;
                            
                            if (parsedData) {
                                initialValue = (fileCount > 1)
                                    ? (parsedData.files?.[fileCounter] || '')
                                    : (parsedData.file || '');
                            }
                            fileCounter++;
                        }

                        if (controlName) {
                                group[controlName] = new FormControl({ 
                                value: initialValue, 
                                disabled: !this.edicion 
                            });
                        }
                    });
                }
            });
        });
        
        this.respuestaFormGroup = this.fb.group(group);
        
        // SOLO INICIALIZAR DEPENDENCIAS (las validaciones se manejan en actualizarControlesPregunta)
        setTimeout(() => {
            this.inicializarDependencias();
        }, 100);
    }
    getExtraControlName(alternativa: any, tipo: string, globalIndex: number): string {
        const cpreguntaAlt = alternativa.cficha_alt;
        const tipos = this.getTipos(alternativa.tipo_alt_extra);
        const countOfType = tipos.filter(t => t === tipo).length;

        // Si solo hay un input de este tipo, no se necesita índice.
        if (countOfType <= 1) {
            return `${cpreguntaAlt}_${tipo}_extra`;
        }

        // Si hay varios, calcula el índice específico para este tipo.
        // Ej: para "text, file, text", el segundo 'text' (globalIndex=2) debe tener typeSpecificIndex=1.
        let typeSpecificIndex = 0;
        for (let i = 0; i < globalIndex; i++) {
            if (tipos[i] === tipo) {
                typeSpecificIndex++;
            }
        }

        return `${cpreguntaAlt}_${tipo}_extra_${typeSpecificIndex}`;
    }
    // ... (isNumberKey, getTipos, updateDatosGenerales, onFileSelected, listDetail, listJerarquia, listSubPregunta son correctos y no necesitan cambios) ...
    isNumberKey(event: KeyboardEvent): boolean {
        const charCode = event.which ? event.which : event.keyCode;
        return (
            (charCode >= 48 && charCode <= 57) ||
            charCode === 8 || charCode === 9 || charCode === 37 || charCode === 39 || charCode === 46
        );
    }

    getTipos(tipoAltExtra: string | null | undefined): string[] {
        if (!tipoAltExtra) return [];
        return tipoAltExtra.includes(',')
            ? tipoAltExtra.split(',').map(t => t.trim())
            : [tipoAltExtra.trim()];
    }

    getDescripcionExtra(alternativa: any, index: number): string {
        if (!alternativa.desc_alt_extra) {
            return alternativa.placeholder_extra || 'Especifique';
        }
        
        const descripciones = alternativa.desc_alt_extra.split('|');
        return descripciones[index]?.trim() || alternativa.placeholder_extra || 'Especifique';
    }

    public get totalPersonal(): number {
        // Si el formulario aún no se ha inicializado, devuelve 0
        if (!this.datosGeneralesFormGroup) {
            return 0;
        }
        
        // Obtenemos los valores de los controles del formulario
        const docentes = this.datosGeneralesFormGroup.get('cant_profesores')?.value;
        const otros = this.datosGeneralesFormGroup.get('total_otros')?.value;
        
        // Los convertimos a número (usando || 0 para manejar casos donde el campo esté vacío o nulo)
        // y los sumamos.
        return (Number(docentes) || 0) + (Number(otros) || 0);
    }

    updateDatosGenerales(result : any) {
        this.datosGeneralesFormGroup.controls['dni_dir'].setValue(result.dni_dir);
        this.datosGeneralesFormGroup.controls['nombres_dir'].setValue(result.director);
        this.datosGeneralesFormGroup.controls['correo_dir'].setValue(result.correo_dir);
        this.datosGeneralesFormGroup.controls['celular_dir'].setValue(result.celular_dir);
        this.datosGeneralesFormGroup.controls['cant_profesores'].setValue(result.t_docentes);
        this.datosGeneralesFormGroup.controls['total_otros'].setValue(result.t_otros);
        this.datosGeneralesFormGroup.controls['cdre'].setValue(result.cdre);
        this.datosGeneralesFormGroup.controls['cugel'].setValue(result.cugel);
        if(result.cfichacabecera === 0) {
            this.datosGeneralesFormGroup.controls['mantenimiento'].setValue('I');
        } else {
            this.datosGeneralesFormGroup.controls['cfichacabecera'].setValue(result.cfichacabecera);
            this.datosGeneralesFormGroup.controls['mantenimiento'].setValue('U');
        }
    }

    onFileSelected(event: any, alternativa: any, fileIndex: number = 0): void {
        const file: File = event.target.files[0];
        if (file) {
            // Crear una clave única que incluya el índice del archivo
            const uniqueKey = this.getFileKey(alternativa.cficha_alt, fileIndex);
            this.fileNames[uniqueKey] = file.name;
            this.selectedFiles[uniqueKey] = file;
            
            // Actualizar el control del formulario
            const fileTypes = this.getTipos(alternativa.tipo_alt_extra).filter(t => t === 'file');
            const controlSuffix = fileTypes.length > 1 ? `_${fileIndex}` : '';
            const controlName = `${alternativa.cficha_alt}_file_extra${controlSuffix}`;
            
            if (this.respuestaFormGroup.contains(controlName)) {
                this.respuestaFormGroup.get(controlName)?.setValue(file.name);
            }
        }
        // Limpiar el input para permitir seleccionar el mismo archivo otra vez
        event.target.value = '';
    }

    listDetail(item : any) : any[] {
        const resultadoFiltrado = this.bodyFicha.filter((x: any) => x.padre === item.cpregunta && (x.tipo === 2 || x.tipo === 3));
        return Array.from(new Map(resultadoFiltrado.map((obj:any) => [obj.jerarquia, obj])).values());
    }

    listJerarquia(item : any, padre : any) {
        return this.bodyFicha.filter((x: any) => x.padre === padre.cpregunta && x.jerarquia == item.jerarquia && (x.tipo === 2 || x.tipo === 3));
    }
    listSubPregunta(item : any, padre : any) {
        return this.bodyFicha.filter((x: any) => x.padre === item.cpregunta && x.tipo === 4);
    }
    getFileLabel(alternativa: any, index: number): string {
        const baseLabel = alternativa.placeholder || 'Subir Evidencia';
        const fileTypes = this.getTipos(alternativa.tipo_alt_extra).filter(t => t === 'file');
        
        if (fileTypes.length > 1) {
            return `${baseLabel} ${index + 1}`;
        }
        return baseLabel;
    }

     isCurrentBlockDirty(): boolean {
        const currentBlockId = this.getCurrentBlockId();
        if (currentBlockId === null) return false;

        // Caso especial: El primer bloque está vinculado a los datos generales
        if (this.currentBlockIndex === 0 && this.datosGeneralesFormGroup.dirty) {
            return true;
        }

        // Comprueba los controles del formulario de respuestas
        for (const controlName in this.respuestaFormGroup.controls) {
            if (this.respuestaFormGroup.controls.hasOwnProperty(controlName)) {
                const control = this.respuestaFormGroup.get(controlName);
                const baseId = controlName.split('_')[0];
                
                // Si el control pertenece al bloque actual y está "sucio" (modificado)
                if (this.controlToBlockMap.get(baseId) === currentBlockId && control?.dirty) {
                    return true;
                }
            }
        }
        return false;
    }

    private resetCurrentBlockDirtyState(): void {
        const currentBlockId = this.getCurrentBlockId();
        if (currentBlockId === null) return;

        if (this.currentBlockIndex === 0) {
            this.datosGeneralesFormGroup.markAsPristine();
        }

        for (const controlName in this.respuestaFormGroup.controls) {
            if (this.respuestaFormGroup.controls.hasOwnProperty(controlName)) {
                const control = this.respuestaFormGroup.get(controlName);
                const baseId = controlName.split('_')[0];
                
                if (this.controlToBlockMap.get(baseId) === currentBlockId) {
                    control?.markAsPristine();
                }
            }
        }
    }

    SaveDatos() {
        this.modalService.showModalLoader(true);
        let formulario: ListSaveCabeceraRequest = this.datosGeneralesFormGroup.value;
        if(this.datosGeneralesFormGroup.valid) {
            // ***** CAMBIO 3: Obtener el ID del bloque actual y pasarlo a la cadena de guardado *****
            const currentBlockId = this.getCurrentBlockId();
            if (currentBlockId === null) {
                this.toastr.error('No se pudo identificar el bloque actual.', 'Error');
                this.modalService.showModalLoader(false);
                return;
            }
            this.saveDatosGenerales(formulario, currentBlockId);
        } else {
            this.modalService.showModalLoader(false);
            this.toastr.warning('Por favor, complete los datos de la sección introductoria.', 'Atención');
        }
    }

    // ***** CAMBIO 4: Modificar la firma para aceptar el ID del bloque *****
    saveDatosGenerales(formulario: ListSaveCabeceraRequest, currentBlockId: any) {
        this.monitoreoService.saveDatosGenerlesFicha(formulario).subscribe({
            next: result => {
                if (result.code == 200) {
                    if (result.result.length > 0 && result.result[0].codigo === 0) {
                        this.modalService.showModalLoader(false);
                        this.toastr.info(result.result[0].mensaje, 'Error');
                        return;
                    }
                    // Actualizar datos locales
                    const cabeceraId = result.result[0].codigo;
                    this.fichaEdit.fichacabeceraid = cabeceraId;
                    localStorage.setItem('ficha'+this.fichaEdit.institucionid.toString(), JSON.stringify(this.fichaEdit));
                    this.datosGeneralesFormGroup.controls['cfichacabecera'].setValue(cabeceraId);
                    this.datosGeneralesFormGroup.controls['mantenimiento'].setValue('U');
                    
                    // ***** CAMBIO 5: Pasar el ID del bloque a SaveRespuestas *****
                    this.SaveRespuestas(currentBlockId);

                } else {
                    this.modalService.showModalLoader(false);
                    this.toastr.error(result.message,"Error");
                }
            },
            error: () => {
                this.modalService.showModalLoader(false);
                this.toastr.error('Ocurrió un error al guardar los datos generales.', 'Error');
            }
        });
    }

    getFileKey(cfichaAlt: number, index: number): string {
        return `${cfichaAlt}_file_${index}`;
    }

    // Función para obtener archivo de descripcion_extra_parsed
    getFileFromExtra(alternativa: any, index: number): string {
        if (!alternativa.lstRespuesta?.descripcion_extra_parsed) {
            return '';
        }
        
        const fileCount = this.getTipos(alternativa.tipo_alt_extra).filter(t => t === 'file').length;
        
        if (fileCount > 1) {
            const filesArray = alternativa.lstRespuesta.descripcion_extra_parsed['files'] || [];
            return filesArray[index] || '';
        } else {
            return alternativa.lstRespuesta.descripcion_extra_parsed['file'] || '';
        }
    }

    SaveRespuestas(currentBlockId: any) {
        const formValues = this.respuestaFormGroup.getRawValue();
        let arrayValor: any[] = [];

        // Construir arrayValor (mantener tu código existente)
        Object.entries(formValues).forEach(([key, value]) => {
            if (key.includes('_extra')) {
                return;
            }
            const baseId = key.split('_')[0];
            if (this.controlToBlockMap.get(baseId) !== currentBlockId) {
                return;
            }
            if (key.includes('_radio') && value !== "" && value !== null) {
                arrayValor.push({ respuesta: String(value), descripcion: "", descripcionextra: "" });
            } 
            else if (key.includes('_checkbox') && value === true) {
                arrayValor.push({ respuesta: baseId, descripcion: "", descripcionextra: "" });
            }
        });

        // --- LÓGICA MEJORADA PARA DATOS EXTRA CON MÚLTIPLES ARCHIVOS ---
        const extraDataCollector = new Map<string, any>();
        
        Object.entries(formValues).forEach(([key, value]) => {
            if (!key.includes('_extra') || value === "" || value === null) {
                return;
            }
            
            const keyParts = key.split('_');
            const baseId = keyParts[0];
            const extraType = keyParts[1]; // 'text' o 'file'

            if (this.controlToBlockMap.get(baseId) !== currentBlockId) {
                return;
            }

            if (!extraDataCollector.has(baseId)) {
                extraDataCollector.set(baseId, {});
            }
            const extraObject = extraDataCollector.get(baseId);

            // Determinar si hay un índice (lo que indica múltiples inputs del mismo tipo)
            const index = keyParts.length > 3 ? parseInt(keyParts[3], 10) : -1;

            if (extraType === 'text') {
                if (index !== -1) { // Múltiples campos de texto
                    if (!extraObject.texts) extraObject.texts = [];
                    // Asegurar que el array tenga la longitud necesaria
                    while (extraObject.texts.length <= index) extraObject.texts.push('');
                    extraObject.texts[index] = String(value);
                } else { // Un solo campo de texto
                    extraObject.text = String(value);
                }
            }
            else if (extraType === 'file') {
                 if (index !== -1) { // Múltiples campos de archivo
                    if (!extraObject.files) extraObject.files = [];
                    while (extraObject.files.length <= index) extraObject.files.push('');
                    extraObject.files[index] = String(value);
                } else { // Un solo campo de archivo
                    extraObject.file = String(value);
                }
            }
        });

        // Aplicar los datos extra a las respuestas
        extraDataCollector.forEach((extraObject, baseId) => {
            const targetIndex = arrayValor.findIndex((r: any) => r.respuesta === baseId);
            if (targetIndex !== -1) {
                if(Object.keys(extraObject).length > 0) {
                    arrayValor[targetIndex].descripcionextra = JSON.stringify(extraObject);
                }
            }
        });

        // Preparar FormData
        const formData = new FormData();
        let request: any = {
            cfichacabecera: this.fichaEdit.fichacabeceraid,
            cficha: this.fichaEdit.fichaid,
            cinstitucion: this.fichaEdit.institucionid,
            tipo: currentBlockId,
            arrayrpta: arrayValor,
            cmodulos: this.fichaEdit.codmodular
        };
        
        formData.append('arrayval', JSON.stringify(request));
        
        // Adjuntar archivos seleccionados - IMPORTANTE: mantener el nombre original
        Object.entries(this.selectedFiles).forEach(([uniqueKey, file]) => {
            const baseId = uniqueKey.split('_')[0];
            if (this.controlToBlockMap.get(baseId) === currentBlockId) {
                formData.append('file', file, file.name);
            }
        });

        this.modalService.showModalLoader(true);

        this.monitoreoService.saveFicha(formData).subscribe({
            next: result => {
                this.modalService.showModalLoader(false);
                if (result.code == 200 && result.result.length > 0) {
                    if (result.result[0].codigo === 0) {
                        this.toastr.info(result.result[0].mensaje, 'Error');
                    } else {
                        this.toastr.success('Bloque guardado correctamente!', 'Exitoso');
                        // Limpiar solo los archivos del bloque actual
                        Object.keys(this.selectedFiles).forEach(key => {
                            const fileBaseId = key.split('_')[0];
                            if (this.controlToBlockMap.get(fileBaseId) === currentBlockId) {
                                delete this.selectedFiles[key];
                                delete this.fileNames[key];
                            }
                        });
                        // Recargar datos para actualizar las URLs
                        this.cargarDatos();
                    }
                } else {
                    this.toastr.error(result.message || 'Error al guardar las respuestas.', 'Error');
                }
            },
            error: err => {
                this.modalService.showModalLoader(false);
                this.toastr.error('Ocurrió un error en la comunicación con el servidor.', 'Error de Red');
            }
        });
    }

    finalizarEncuesta(){
        if(!this.respuestaFormGroup.valid) {
            this.toastr.error('Faltan completar campos obligatorios en la ficha.', 'Error');
            return;
        }
        let formulario: ListSaveCabeceraRequest = this.datosGeneralesFormGroup.value;

        const dialogRef = this.dialog.open(FichaLlenadoModalComponent,{
            data: {},
            width: '280px'
        });
        dialogRef.afterClosed().subscribe(result => {
            if(result){
                formulario.mantenimiento = "F";
                formulario.fvisitas = "01/01/1900";
                this.modalService.showModalLoader(true);
                this.monitoreoService.finalizarNewFicha(formulario).subscribe(result => {
                    this.modalService.showModalLoader(false);
                    if (result.code === 200) {
                        if(result.result.codigo != 0) {
                            this.toastr.success(result.result.mensaje, 'Exitoso');
                            this.router.navigate(['./lista-ficha-monitoreo/'+this.formularioId.toString()+"/"+"lista-institucion/"+this.fichaEdit.fichaid.toString()]);
                        } else {
                            this.toastr.error(result.result.mensaje, 'Error');
                        }
                    } else {
                        this.toastr.error(result.message, 'Error');
                    }
                });
            }
        });
    }

    listChildHeaders(parentQuestion: any): any[] {
        if (!this.bodyFicha) return [];
        // Busca elementos de tipo 5 cuyo padre sea la pregunta principal
        return this.bodyFicha.filter((x: any) => x.padre === parentQuestion.cpregunta && x.tipo === 5);
    }

    /**
     * NUEVA FUNCIÓN: Encuentra las sub-preguntas (Tipo 4) que son
     * hijas de una sub-cabecera (Tipo 5).
     */
    listQuestionsForHeader(header: any): any[] {
        if (!this.bodyFicha) return [];
        // Busca elementos de tipo 4 cuyo padre sea la sub-cabecera
        return this.bodyFicha.filter((x: any) => x.padre === header.cpregunta && x.tipo === 4);
    }

    /**
     * NUEVA FUNCIÓN: Devuelve una clase CSS para el color de la cabecera.
     * Como el JSON no tiene una propiedad de color, lo deducimos del texto de la pregunta.
     */
    getHeaderColorClass(item: any): string {
        const pregunta = item.pregunta.toLowerCase();
        if (pregunta.includes('información de emergencia')) {
            return 'header-banner-verde';
        } else if (pregunta.includes('riesgo de peligro')) {
            return 'header-banner-amarillo';
        } else if (pregunta.includes('prohibición')) {
            return 'header-banner-rojo';
        } else if (pregunta.includes('obligación')) {
            return 'header-banner-azul';
        }
        // Color por defecto si no coincide ninguno
        return 'default-header-color';
    }

    private obtenerPreguntasDependientes(cfichaAltDependiente: number): any[] {
        const preguntasDependientes: any[] = [];
        
        this.bodyFicha.forEach((pregunta: any) => {
            if (pregunta.lstAlternativa) {
                pregunta.lstAlternativa.forEach((alternativa: any) => {
                    // Verificar si esta alternativa depende de la alternativa específica
                    if (alternativa.depen_respuesta_ant != null && 
                        alternativa.depen_respuesta_ant === cfichaAltDependiente) {
                        if (!preguntasDependientes.includes(pregunta)) {
                            preguntasDependientes.push(pregunta);
                        }
                    }
                });
            }
        });

        return preguntasDependientes;
    }

    // FUNCIÓN PARA BLOQUEAR/DESBLOQUEAR PREGUNTAS DEPENDIENTES
    private actualizarEstadoPreguntasDependientes(cfichaAlt: number, estaMarcada: boolean) {
        const preguntasDependientes = this.obtenerPreguntasDependientes(cfichaAlt);
        
        preguntasDependientes.forEach((pregunta: any) => {
            // Deshabilitar preguntas dependientes cuando la alternativa padre está marcada
            this.actualizarControlesPregunta(pregunta, estaMarcada);
        });
    }

    // FUNCIÓN PARA ACTUALIZAR EL ESTADO DE LOS CONTROLES DE UNA PREGUNTA
    private actualizarControlesPregunta(pregunta: any, deshabilitar: boolean) {
        if (!pregunta.lstAlternativa) return;

        pregunta.lstAlternativa.forEach((alternativa: any) => {
            if (alternativa.tipo_alt === 'radio') {
                const controlName = pregunta.cpregunta.toString() + '_radio';
                const control = this.respuestaFormGroup.get(controlName);
                if (control) {
                    if (deshabilitar) {
                        control.disable();
                        control.setValue('');
                        // QUITAR VALIDACIÓN REQUERIDA CUANDO SE DESHABILITA
                        control.clearValidators();
                    } else {
                        control.enable();
                        // APLICAR VALIDACIÓN REQUERIDA SI LA ALTERNATIVA ES REQUERIDA
                        if (alternativa.campo_requerido) {
                            control.setValidators([Validators.required]);
                        }
                    }
                    control.updateValueAndValidity();
                }
            } 
            else if (alternativa.tipo_alt === 'checkbox') {
                const controlName = alternativa.cficha_alt.toString() + '_checkbox';
                const control = this.respuestaFormGroup.get(controlName);
                if (control) {
                    if (deshabilitar) {
                        control.disable();
                        control.setValue(false);
                        // QUITAR VALIDACIÓN REQUERIDA CUANDO SE DESHABILITA
                        control.clearValidators();
                    } else {
                        control.enable();
                        // APLICAR VALIDACIÓN REQUERIDA SI LA ALTERNATIVA ES REQUERIDA
                        if (alternativa.campo_requerido) {
                            control.setValidators([Validators.requiredTrue]);
                        }
                    }
                    control.updateValueAndValidity();
                }
            }

            // También manejar campos extra si existen
            if (alternativa.tiene_alt_extra === 'S') {
                const tipos = this.getTipos(alternativa.tipo_alt_extra);
                const fileCount = tipos.filter((t: string) => t === 'file').length;
                
                tipos.forEach((tipo: string, index: number) => {
                    if (tipo === 'text' || tipo === 'file') {
                        const controlSuffix = fileCount > 1 && tipo === 'file' ? `_${index}` : '';
                        const controlName = alternativa.cficha_alt.toString() + '_' + tipo + '_extra' + controlSuffix;
                        const control = this.respuestaFormGroup.get(controlName);
                        
                        if (control) {
                            if (deshabilitar) {
                                control.disable();
                                control.setValue('');
                                // QUITAR VALIDACIÓN REQUERIDA DE CAMPOS EXTRA
                                control.clearValidators();
                            } else {
                                control.enable();
                                // APLICAR VALIDACIÓN REQUERIDA SI LA ALTERNATIVA PRINCIPAL ES REQUERIDA
                                if (alternativa.campo_requerido) {
                                    const validators = [Validators.required];
                                    if (tipo === 'text' && alternativa.validar_entero === 1) {
                                        validators.push(Validators.pattern(/^[0-9]+$/));
                                    }
                                    control.setValidators(validators);
                                }
                            }
                            control.updateValueAndValidity();
                        }
                    }
                });
            }
        });
    }

    // FUNCIÓN CORREGIDA: MANEJAR CAMBIOS EN RADIO BUTTONS CON DEPENDENCIAS
    onRadioChange(cpregunta: number, cfichaAlt: number, event: any) {
        const alternativa = this.encontrarAlternativaPorId(cfichaAlt);
        if (alternativa && alternativa.depen_respuesta_ant != 0) {
            const estaMarcada = event.value === cfichaAlt;
            // Bloquear preguntas dependientes cuando esta alternativa está marcada
            this.actualizarEstadoPreguntasDependientes(cfichaAlt, estaMarcada);
        } else {
            // Si NO tiene dependencia, desbloquear cualquier pregunta que pudiera estar bloqueada
            this.desbloquearTodasLasPreguntasDependientes();
        }
    }

    // FUNCIÓN CORREGIDA: MANEJAR CAMBIOS EN CHECKBOX CON DEPENDENCIAS
    onCheckboxChange(cfichaAlt: number, event: any) {
        const alternativa = this.encontrarAlternativaPorId(cfichaAlt);
        
        if (alternativa && alternativa.depen_respuesta_ant != null) {
            const estaMarcada = event.checked;
            // Bloquear preguntas dependientes cuando este checkbox está marcado
            this.actualizarEstadoPreguntasDependientes(cfichaAlt, estaMarcada);
        } else {
            // Si NO tiene dependencia, desbloquear preguntas
            this.desbloquearTodasLasPreguntasDependientes();
        }
    }

    // FUNCIÓN CORREGIDA: DESBLOQUEAR TODAS LAS PREGUNTAS DEPENDIENTES
    private desbloquearTodasLasPreguntasDependientes() {
        // Buscar todas las preguntas que tengan alternativas con dependencias
        this.bodyFicha.forEach((pregunta: any) => {
            if (pregunta.lstAlternativa) {
                const tieneDependencias = pregunta.lstAlternativa.some((alt: any) => 
                    alt.depen_respuesta_ant != null
                );
                
                if (tieneDependencias) {
                    // Verificar si ninguna de las alternativas padre está marcada
                    const algunaAlternativaPadreMarcada = this.verificarSiAlgunaAlternativaPadreEstaMarcada(pregunta);
                    
                    if (!algunaAlternativaPadreMarcada) {
                        // Si no hay alternativas padre marcadas, desbloquear la pregunta
                        this.actualizarControlesPregunta(pregunta, false);
                    }
                }
            }
        });
    }

    // FUNCIÓN CORREGIDA: VERIFICAR SI ALGUNA ALTERNATIVA PADRE ESTÁ MARCADA
    private verificarSiAlgunaAlternativaPadreEstaMarcada(pregunta: any): boolean {
        if (!pregunta.lstAlternativa) return false;

        for (const alternativa of pregunta.lstAlternativa) {
            if (alternativa.depen_respuesta_ant != null) {
                // Buscar si la alternativa padre está marcada
                const alternativaPadre = this.encontrarAlternativaPadrePorId(alternativa.depen_respuesta_ant);
                if (alternativaPadre) {
                    if (alternativaPadre.tipo_alt === 'radio') {
                        const controlName = alternativaPadre.cpregunta.toString() + '_radio';
                        const control = this.respuestaFormGroup.get(controlName);
                        if (control && control.value === alternativaPadre.cficha_alt) {
                            return true;
                        }
                    } else if (alternativaPadre.tipo_alt === 'checkbox') {
                        const controlName = alternativaPadre.cficha_alt.toString() + '_checkbox';
                        const control = this.respuestaFormGroup.get(controlName);
                        if (control && control.value === true) {
                            return true;
                        }
                    }
                }
            }
        }
        
        return false;
    }

    // FUNCIÓN CORREGIDA: ENCONTRAR ALTERNATIVA POR CFICHA_ALT
    private encontrarAlternativaPorId(cfichaAlt: number): any {
        for (const pregunta of this.bodyFicha) {
            if (pregunta.lstAlternativa) {
                const alternativa = pregunta.lstAlternativa.find((alt: any) => 
                    alt.depen_respuesta_ant === cfichaAlt
                );
                if (alternativa) return alternativa;
            }
        }
        return null;
    }
    private encontrarAlternativaPadrePorId(cfichaAlt: number): any {
        for (const pregunta of this.bodyFicha) {
            if (pregunta.lstAlternativa) {
                const alternativa = pregunta.lstAlternativa.find((alt: any) => 
                    alt.cficha_alt === cfichaAlt
                );
                if (alternativa) return alternativa;
            }
        }
        return null;
    }

    // FUNCIÓN CORREGIDA: ENCONTRAR ALTERNATIVA POR CFICHA_ALT (para buscar alternativas padre)
    private encontrarAlternativaPorCfichaAlt(cfichaAlt: number): any {
        for (const pregunta of this.bodyFicha) {
            if (pregunta.lstAlternativa) {
                const alternativa = pregunta.lstAlternativa.find((alt: any) => alt.cficha_alt === cfichaAlt);
                if (alternativa) return alternativa;
            }
        }
        return null;
    }

    // FUNCIÓN CORREGIDA: INICIALIZAR DEPENDENCIAS AL CARGAR EL FORMULARIO
    private inicializarDependencias() {
        this.bodyFicha.forEach((pregunta: any) => {
            if (pregunta.lstAlternativa) {
                pregunta.lstAlternativa.forEach((alternativa: any) => {
                    // Verificar si esta alternativa tiene hijos que dependen de ella
                    const tieneHijos = this.obtenerPreguntasDependientes(alternativa.cficha_alt).length > 0;
                    
                    if (tieneHijos) {
                        // Verificar si esta alternativa padre está marcada
                        if (alternativa.tipo_alt === 'radio') {
                            const controlName = alternativa.cpregunta.toString() + '_radio';
                            const control = this.respuestaFormGroup.get(controlName);
                            if (control && control.value === alternativa.cficha_alt) {
                                // Si está marcada, bloquear las preguntas dependientes
                                this.actualizarEstadoPreguntasDependientes(alternativa.cficha_alt, true);
                            }
                        } else if (alternativa.tipo_alt === 'checkbox') {
                            const controlName = alternativa.cficha_alt.toString() + '_checkbox';
                            const control = this.respuestaFormGroup.get(controlName);
                            if (control && control.value === true) {
                                // Si está marcada, bloquear las preguntas dependientes
                                this.actualizarEstadoPreguntasDependientes(alternativa.cficha_alt, true);
                            }
                        }
                    }
                });
            }
        });
    }

    backForm(){
        localStorage.removeItem('ficha' + this.fichaEdit.institucionid.toString());
        this.location.back();
    }
}