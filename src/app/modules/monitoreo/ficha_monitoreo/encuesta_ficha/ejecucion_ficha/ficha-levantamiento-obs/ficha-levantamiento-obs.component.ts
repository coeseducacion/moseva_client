import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { GetListFichas } from "src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-ficha-monitoreo/request/list_fichas.request";
import { MonitoreoService } from "src/app/services/monitoreo/monitoreo.service";
import { AprobacionDocFichaComponent } from "../../../modal/aprobacion-doc-ficha/aprobacion-doc-ficha.component";
import { DispositivoCommentModalComponent } from "src/app/modules/seguridad/dispositivo/modals/dispositivo-comment-modal/dispositivo-comment-modal.component";
import { ModalService } from "src/app/services/modal/modal.service";
import { SubirArchivoFichaObservadaComponent } from "../../../modal/subir-archivo-ficha-observada/subir-archivo-ficha-observada.component";

@Component({
    selector: 'app-ficha-levantamiento-obs',
    templateUrl: './ficha-levantamiento-obs.component.html',
    styleUrls: ['./ficha-levantamiento-obs.component.css']
})

export class FichaLevantamientoObsComponent implements OnInit {
    formularioId : number;
    loading: boolean = true;
    selectFicha : any;
    periodo : number= new Date().getFullYear();
    listFichas:any = [];
    dataSource: MatTableDataSource<any>;
    displayedColumns: string[] = [
        'codlocal',
        'codmodular',
        'director', 
        'nombreie',
        'ugel',
        'opcionedit'
    ];
    detailColumns: string[] = ['opcion', 'estado', 'historico', 'pregunta', 'archivo'];
    expandedElement: any | null = null;
    showVerifiedByColumn: boolean = false;

    constructor(private route: ActivatedRoute,
        private monitoreoService : MonitoreoService,
        private toastr: ToastrService,
        public dialog: MatDialog,
        public modalService : ModalService
    ){
        this.formularioId = 0;
        this.dataSource = new MatTableDataSource<any>();
    }

    ngOnInit(): void {
        this.route.params.subscribe(params =>{
            let formularioParms : string = String(params['formularioId']);
            this.formularioId = Number(formularioParms);
        });
        this.cargarData();
    }
    
    cargarData() {
        this.listarFichas();
    }

    listarFichas() {
        let request = new GetListFichas();
        request.cusuario = 0;
        request.cperfil = 0;
        request.fechaini = "01/01/1900";
        request.fechafin = "01/01/2100";
        request.tipo = "A";
        this.monitoreoService.listFichas(request).subscribe(result => {
            this.loading = false;
            this.listFichas = result;
            this.listFichas = this.listFichas.filter((x:any)=>x.periodo > 2019);
            let listfichaId = this.listFichas.filter((x:any)=>x.periodo === this.periodo);
            if(listfichaId.length > 0) {
                this.selectFicha = listfichaId[0];
                this.listarUgelDocumentos();
            }
        }, error=> {
            this.toastr.error("Error al obtener datos", 'Error');
        });
    }

    listarUgelDocumentos() {
        this.dataSource = new MatTableDataSource<any>();
        this.modalService.showModalLoader(true);
        this.monitoreoService.validateDocFichaIeUgelList(this.selectFicha.cficha).subscribe(result => {
            this.modalService.showModalLoader(false);
            if(result.code === 200) {
                this.dataSource = new MatTableDataSource<any>(result.result);
                this.checkIfShowVerifiedByColumn(result.result);
            }
        }, error=> {
            this.modalService.showModalLoader(false);
            this.toastr.error("Error al obtener datos", 'Error');
        });  
    }

    checkIfShowVerifiedByColumn(data: any[]): void {
        this.showVerifiedByColumn = false;
        // Recorrer todos los elementos y sus detalles
        data.forEach(row => {
            if (row.detail && Array.isArray(row.detail)) {
                const hasEstadoGreaterThan3 = row.detail.some((element: any) => 
                    element.estado > 3
                );
                
                if (hasEstadoGreaterThan3) {
                    this.showVerifiedByColumn = true;
                    return;
                }
            }
        });
    }

    getVerificadoPor(element: any): string {
        if (element.estado > 3) {
            return element.verificado_por || 'Region ';
        }
        return '';
    }

    viewDetail(row: any) {
        this.expandedElement = this.expandedElement === row ? null : row;
    }

    updateStateDocument(row : any, rowFather : any) {
        const authuser = this.monitoreoService.getSession();
        let cperfil = 0;
        if(authuser != null){
            cperfil = authuser.cperfil;
        }
        row.mantenimiento = row.estado === 3 ? 'C' : 'U';
        row.periodo = this.selectFicha.periodo;
        row.cperfil = cperfil;
        row.codlocal = rowFather.codlocal;
        row.dni_director = rowFather.dni_director;

        const archivosExistentes = this.getArchivos(row.archivo_extra);

        const dialogRef = this.dialog.open(SubirArchivoFichaObservadaComponent, {
            data: {
                ...row,
                archivosExistentes: archivosExistentes,
                totalArchivosPermitidos: Math.max(1, archivosExistentes.length)
            },
            autoFocus: false,
            panelClass: ['custom-dialog-container'], // Añade esta clase
            width: '900px',
            maxWidth: '95vw',
            maxHeight: '90vh'
        });
        dialogRef.afterClosed().subscribe(result => {
            if(result)
                this.cargarData();
        });
    }

    getArchivos(archivoString: string): string[] {
        try {
            // Si viene vacío
            if (!archivoString || archivoString.trim() === '') {
                return [];
            }
            
            // Limpiar comillas extras si las hay
            let cleanString = archivoString.trim();
            if (cleanString.startsWith('"') && cleanString.endsWith('"')) {
                cleanString = cleanString.substring(1, cleanString.length - 1);
            }
            
            // Intenta parsear como JSON
            const archivoObj = JSON.parse(cleanString);
            
            // Caso 1: Tiene propiedad "files" (array)
            if (archivoObj.files && Array.isArray(archivoObj.files)) {
                return archivoObj.files.filter((url: string) => 
                    url && url.trim() !== '' && this.isValidUrl(url)
                );
            }
            
            // Caso 2: Tiene propiedad "file" (string)
            if (archivoObj.file && typeof archivoObj.file === 'string') {
                return this.isValidUrl(archivoObj.file) ? [archivoObj.file] : [];
            }
            
            // Caso 3: Es un array directo
            if (Array.isArray(archivoObj)) {
                return archivoObj.filter((url: string) => 
                    url && url.trim() !== '' && this.isValidUrl(url)
                );
            }
            
            // Caso 4: Es un objeto con URL directa
            if (typeof archivoObj === 'object' && archivoObj.url) {
                return this.isValidUrl(archivoObj.url) ? [archivoObj.url] : [];
            }
            
            return [];
            
        } catch (error) {
            // Si no es JSON válido, verifica si es una URL directa
            if (this.isValidUrl(archivoString)) {
                return [archivoString];
            }
            return [];
        }
    }

    viewComment(row : any) {
        this.monitoreoService.validateDocFichaObservacionesList(row.cdocumento_archivo).subscribe(result => {
            if(result.code === 200) {
                this.viewModalComment(result.result);
            }
        }, error => {
            this.loading = false;
        });
    }

    viewModalComment(resultData : any) {
        const dialogRef = this.dialog.open(DispositivoCommentModalComponent,{
            data: resultData
        });
    }

    getRiskClass(riskEstado: number): string {
        let estado : string = "";
        switch (riskEstado) {
            case 0:
                estado = 'pendiente';
                break;
            case 1:
                estado = 'pendiente';
                break;
            case 2:
                estado = 'revisado';
                break;
            case 3:
                estado = 'verificado';
                break;
            case 4:
                estado = 'pendiente';
                break;
            case 5:
                estado = 'revisado';
                break;
            case 6:
                estado = 'verificado';
                break;
            default:
                estado = 'pendiente'
                break;
        }
        return estado; // Por defecto
    }

    isValidUrl(url: string): boolean {
        try {
            // Verifica que sea string y no esté vacía
            if (!url || typeof url !== 'string' || url.trim() === '') {
                return false;
            }
            
            const cleanUrl = url.trim();
            
            // Verifica formato básico de URL
            const urlPattern = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i;
            return urlPattern.test(cleanUrl);
            
        } catch (error) {
            return false;
        }
    }

    get displayedDetailColumns(): string[] {
        const baseColumns = ['opcion', 'estado', 'historico', 'pregunta', 'archivo'];
        
        if (this.showVerifiedByColumn) {
            // Insertar 'verificado_por' después de 'estado'
            const index = baseColumns.indexOf('estado');
            baseColumns.splice(index + 1, 0, 'verificado_por');
        }
        
        return baseColumns;
    }

    verUrl(url: string) {
        if (url && this.isValidUrl(url)) {
            // Agrega seguridad para enlaces externos
            window.open(url, '_blank', 'noopener,noreferrer');
        } else {
            this.toastr.warning('URL no válida o no disponible', 'Advertencia');
        }
    }

    applyFilter(event: Event) {
        const filterValue = (event.target as HTMLInputElement).value;
        this.dataSource.filter = filterValue.trim().toLowerCase();
        if (this.dataSource.paginator) {
        this.dataSource.paginator.firstPage();
        }
    }
}