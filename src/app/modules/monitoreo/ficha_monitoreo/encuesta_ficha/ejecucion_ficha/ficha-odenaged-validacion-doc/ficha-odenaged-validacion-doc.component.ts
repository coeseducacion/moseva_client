import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { HomeViewComponentComponent } from "src/app/modules/home/home-view-component/home-view-component.component";
import { Location } from '@angular/common';
import { MatTableDataSource } from "@angular/material/table";
import { MonitoreoService } from "src/app/services/monitoreo/monitoreo.service";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { AprobacionDocFichaComponent } from "../../../modal/aprobacion-doc-ficha/aprobacion-doc-ficha.component";
import { DispositivoCommentModalComponent } from "src/app/modules/seguridad/dispositivo/modals/dispositivo-comment-modal/dispositivo-comment-modal.component";
import { ModalService } from "src/app/services/modal/modal.service";

@Component({
  selector: 'app-ficha-odenaged-validacion-doc',
  templateUrl: './ficha-odenaged-validacion-doc.component.html',
  styleUrls: ['./ficha-odenaged-validacion-doc.component.css']
})

export class FichaOdenagedValidacionDocComponent implements OnInit {
    formularioId : Number;
    cugel : Number;
    cficha : Number;
    loading : boolean = true;
    dataSource: MatTableDataSource<any>;
    displayedColumns: string[] = [
        'estado',
        'codlocal',
        'codmodular',
        'director', 
        'nombreie',
        'ugel',
        'opcionedit'
    ];
    detailColumns: string[] = ['opcion', 'estado', 'historico', 'pregunta', 'archivo'];
    expandedElement: any | null = null;

    constructor(private route: ActivatedRoute,
        private homeViewComponentComponent:HomeViewComponentComponent,
        private location: Location,
        private monitoreoService : MonitoreoService,
        private toastr: ToastrService,
        public dialog: MatDialog,
        public modalService : ModalService
    ){
        this.formularioId = 0;
        this.cugel = 0;
        this.cficha = 0;
        this.dataSource = new MatTableDataSource<any>();
    }

    ngOnInit(): void {
        this.formularioId = this.homeViewComponentComponent.formulario();
        this.route.params.subscribe(params =>{
            let formularioParms : string = String(params['ugelId']);
            this.cugel = Number(formularioParms);
        });
        this.route.params.subscribe(params => {
            this.cugel = Number(params['ugelId']);
            this.cficha = Number(params['cficha']);
        });
        this.cargarData(false);
    }

    cargarData(load : boolean) {
        this.modalService.showModalLoader(load);
        var request = {
            "cficha" : this.cficha,
            "cugel" : this.cugel
        }
        this.monitoreoService.validateDocOdenagedFichaIeList(request).subscribe(result => {
            this.loading = false;
            this.modalService.showModalLoader(false);
            if(result.code === 200) {
                this.dataSource = new MatTableDataSource<any>(result.result);
            } else {
                this.toastr.info(result.message, 'Error');
            }
        }, error=> {
            this.toastr.error("Error al obtener datos", 'Error');
        });        
    }

    viewDetail(row: any) {
        this.expandedElement = this.expandedElement === row ? null : row;
    }

    updateStateDocument(row : any) {
        row.opc = "O";//ODENAGED
        const dialogRef = this.dialog.open(AprobacionDocFichaComponent,{
            data: row,
            width: 'clamp(450px, 50vw, 600px)',
            autoFocus: false,
            panelClass: 'aprobacion-acta-dialog-container'
        });
        dialogRef.afterClosed().subscribe(result => {
            if(result) {
                this.cargarData(true);
            }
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
            case 3:
                estado = 'pendiente'
                break;
            case 4:
                estado = 'revisado'
                break;
            case 5:
                estado = 'verificado'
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

    backForm(){
    this.location.back();
  }
}