import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { SecurityService } from '../security/security.service';
import { Observable } from 'rxjs';
import { MonitoreoPaths } from './monitoreo.paths';
import { map } from 'rxjs/operators';
import { GetModuleRequest } from 'src/app/agents/home/request/get_module.request';
import { GetListFichas } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-ficha-monitoreo/request/list_fichas.request';
import { ListInstitucionRequest } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-institucion/request/get_institucion.request';
import { ListInstitucionResponse } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-institucion/response/list_institucion.response';
import { ListInstitucionResult } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-institucion/result/list_institucion.result';
import { ListFichaCabeceraRequest } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-llenado/request/list-ficha-cabecera.request';
import { ListSaveCabeceraRequest } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-llenado/request/list-save-cabecera.request';
import { ListInstitucionPlanMultRequest } from 'src/app/agents/monitoreo/plan_multisectorial/actas/request/get_institucion_plan_mult.request';
import { ListInstitucionPlanMultResponse } from 'src/app/agents/monitoreo/plan_multisectorial/actas/response/get_institucion_plan_mult.response';
import { ListSaveInstitucionPlanMultRequest } from 'src/app/agents/monitoreo/plan_multisectorial/actas/request/get_save_institucion_plan_mult.request';
import { ListInstitucionAsigPlanMultRequest } from 'src/app/agents/monitoreo/plan_multisectorial/mantenimiento/request/get_institucion_asign_plan_mult.request';
import { ListSaveSalidaUgelKitsRequest } from 'src/app/agents/monitoreo/plan_multisectorial/mantenimiento/request/get_save_salida_ugel_kits.request';
import { ListSaveFichaRequest } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-llenado/request/list-save-ficha.request';
import { GetReporteFichaRequest } from 'src/app/agents/monitoreo/plan_multisectorial/reporte-multisectorial/request/get_reporte_ficha.request';
import { GetDocumentosListResponse } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/documentacion/response/get_documentos_list.response';
import { ListSaveDocumentRequest } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/documentacion/request/list-save-documentos.request';
import { ListFichaBodyRequest } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-llenado/request/list-ficha-body.request';

@Injectable()
export class MonitoreoService {
    _url: string;
    headers: HttpHeaders;

    constructor(private http: HttpClient, private securityService: SecurityService) {
        this._url = environment.urlApiOdenagedApp;
        this.headers = new HttpHeaders({
            'Authorization': '{data}',
            'Content-Type': 'application/json'
        });
    }

    getSession() {
        if (this.securityService.currentUserValue && this.securityService.currentUserValue.Authenticated) {
            return this.securityService.currentUserValue;
        } else {
          return null;
        }
    }

    getUserIds() {
        if (this.securityService.currentUserIdsValue) {
            return this.securityService.currentUserIdsValue;
        } else {
          return null;
        }
    }
    
    listFichas(request: GetListFichas): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListFichas}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listFichasbyId(cficha : Number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListFichasById}?cficha=${cficha}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    mantFicha(request : any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.MantFicha}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listInstituciones(request: ListInstitucionRequest): Observable<ListInstitucionResponse> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListInstituciones}`, request)
        .pipe(map(r=>r)) as Observable<ListInstitucionResponse>;
    }
    listFichaMonitoreo(request: ListFichaCabeceraRequest): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListFichaMonitoreo}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listDatosGenerales(request: ListFichaCabeceraRequest): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListDatosGenerales}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listBodyFicha(request: ListFichaBodyRequest): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListBodyFicha}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveDatosGenerlesFicha(request: ListSaveCabeceraRequest ): Observable<any>{
        return this.http.post(`${this._url}${MonitoreoPaths.SaveFichaDatosGenerles}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listInstitucionPlanMult(request: ListInstitucionPlanMultRequest): Observable<ListInstitucionPlanMultResponse> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListInstPlanMultisectorial}`, request)
        .pipe(map(r=>r)) as Observable<ListInstitucionPlanMultResponse>;
    }
    saveActasPlanMult(request: ListSaveInstitucionPlanMultRequest): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.SaveActaPlanMultisectorial}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    uploadActa(formData : FormData): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.UpdateActa}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    deleteActa(formData : FormData): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.DeleteActa}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    asignacionKits(request : ListInstitucionAsigPlanMultRequest): Observable<ListInstitucionPlanMultResponse> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListKitsPlanMultisectorial}`, request)
        .pipe(map(r=>r)) as Observable<ListInstitucionPlanMultResponse>;
    }
    salidaUgelKits(request:any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.SaveSalidaUgelKits}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    recepcionUgelKits(request:any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.SaveRecepcionUgelKits}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    reporteKitsUGEL(periodo : number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListarReporteKitsUGEL}?periodo=${periodo}`,{})
        .pipe(map(r=>r)) as Observable<any>;
    }
    reporteKitsIE(periodo : number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListarReporteKitsIE}?periodo=${periodo}`,{})
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveFicha(formData : FormData): Observable<any>{
        return this.http.post(`${this._url}${MonitoreoPaths.SaveFicha}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    finalizarFicha(request: ListSaveCabeceraRequest ): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.FinalizarFicha}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    finalizarNewFicha(request: ListSaveCabeceraRequest ): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.FinalizarNewFicha}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    reporteFichas(request: GetReporteFichaRequest): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ReporteFicha}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    exportarFicha(request: any ): Observable<Blob> {
        return this.http.post(`${this._url}${MonitoreoPaths.ExportarFicha}`, request
        ,{ headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<Blob>;
    }
    sendFicha(request: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.SendFicha}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    exportarDatosGeneralesFicha(fichaid : number): Observable<Blob> {
        return this.http.post(`${this._url}${MonitoreoPaths.ExportarDatosGeneralesFicha}?fichaid=${fichaid}`, {},
        { headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<any>;
    }
    exportarDatosGeneralesFilaFicha(fichaid : number): Observable<Blob> {
        return this.http.post(`${this._url}${MonitoreoPaths.ExportarDatosGeneralesFilaFicha}?fichaid=${fichaid}`, {},
        { headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<any>;
    }
    brechaPriorizacion(fichaid : number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ContarBrechaPriorizacion}?fichaid=${fichaid}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listaPriorizacion(fichaid : number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListaPriorizacion}?fichaid=${fichaid}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listaProgramacion(fichaid : number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListaProgramacion}?fichaid=${fichaid}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    busquedaDNI(nombredni : string): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.BusquedaNombres}?valor=${nombredni}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    busquedaDNI2(urldni : string): Observable<any> {
        return this.http.get(urldni)
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveMetaPriorizacion(request: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.SaveMetaPriorizacion}?cpriorizacion_conf=${request.cpriorizacion_conf}&meta=${request.meta}&opc=${request.opc}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    savePriorizacion(request: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.SavePriorizacion}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listPriorizacionRevision(fichaId: number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListPriorizacionRevision}?fichaid=${fichaId}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    exportarPriorizacion(fichaId: any ): Observable<Blob> {
        return this.http.post(`${this._url}${MonitoreoPaths.ExportarPriorizacion}?fichaid=${fichaId}`, {}
        ,{ headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<Blob>;
    }
    exportarPriorizacionExcel(fichaId: any ): Observable<Blob> {
        return this.http.post(`${this._url}${MonitoreoPaths.ExportarPriorizacionExcel}?fichaid=${fichaId}`, {}
        ,{ headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<Blob>;
    }
    exportarPriorizacionDispositivo(fichaId: any ): Observable<Blob> {
        return this.http.post(`${this._url}${MonitoreoPaths.ExportarPriorizacionDispo}?fichaid=${fichaId}`, {}
        ,{ headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<Blob>;
    }
    savePrioDispositivo(request: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.SavePrioDispositivo}?fichaid=${request.fichaId}&codmodular=${request.codmodular}&priorizar=${request.priorizar}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    savePrioPlano(request: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.SavePrioPlano}?fichaid=${request.fichaId}&codmodular=${request.codmodular}&priorizar=${request.priorizar}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listDirectoresPgrd(fichaid : number): Observable<GetDocumentosListResponse[]> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListDirectoresPgrd}?fichaid=${fichaid}`, {})
        .pipe(map(r=>r)) as Observable<GetDocumentosListResponse[]>;
    }
    saveDocumentPgrd(request: any ): Observable<any>{
        return this.http.post(`${this._url}${MonitoreoPaths.SaveDocumentos}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listEncuestas(request: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListEncuestas}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listPregunta(encuestaId: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListPregunta}?cencuesta=${encuestaId}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listRespuesta(request: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListRespuesta}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listRespuestaDetalle(request: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListRespuestaDetalle}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    exportarListaCotejo(encuestaId: any): Observable<Blob> {
        return this.http.post(`${this._url}${MonitoreoPaths.ExportarListaCotejo}?cencuesta=${encuestaId}`, {}
        ,{ headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<Blob>;
    }
    saveListaCotejo(formData : FormData): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.SaveListaCotejo}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    downloadListIEUGEL(fichaId: number, cdre : number, estado : number): Observable<Blob> {
        return this.http.post(`${this._url}${MonitoreoPaths.DownloadListIEUGEL}?fichaid=${fichaId}&cdre=${cdre}&estado=${estado}`, {},
            { headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<Blob>;
    }
    listAllPriorizacion(): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListAllPriorizacion}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listIeDRE(cpriorizacion : number, cdre : number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListIeDRE}?cpriorizacion=${cpriorizacion}&cdre=${cdre}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listPriorizacionGeneralUgel(): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListPriorizacionGeneralUgel}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listResumenPriorizacion(cpriorizacion : number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListPriorizacionResumen}?cpriorizacion=${cpriorizacion}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listaPriorizacionDre(cpriorizacion : number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListaPriorizacionDre}?cpriorizacion=${cpriorizacion}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listaActaDre(cperiodo_anio : number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListaActaDre}?cperiodo_anio=${cperiodo_anio}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveActaDre(request : any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.SaveActaDre}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    savePrioProgramado(request: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.SavePrioProgramado}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveProgramadoFormacion(request: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.SaveProgramadoFormacion}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listaPriorizacionFormacion(cperiodo_anio : number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListaPriorizacionFormacion}?cperiodo_anio=${cperiodo_anio}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listaActaCantidad(request : any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListaActaCantidad}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listaPlano(request : any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ListaPlano}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveActaCantidad(request : any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.SaveActaCantidad}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    savePlanoProgramacion(request : any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.SavePlanoProgramacion}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    generateCodigoActa(cpriorizacion_configuracion : number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.GenerateCodigoActa}?cpriorizacion_configuracion=${cpriorizacion_configuracion}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    validateDocFichaList(cficha : number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ValidateDocFichaList}?cficha=${cficha}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    validateDocFichaIeList(request: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ValidateDocFichaIeList}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    validateDocFichaObservacionMant(request: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ValidateDocFichaObservacionMant}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    validateDocFichaObservacionesList(cdocumento_archivo: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ValidateDocFichaObservacionesList}?cdocumento_archivo=${cdocumento_archivo}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    validateDocFichaIeUgelList(cficha: number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ValidateDocFichaIeUgelList}?cficha=${cficha}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    validateDocFichaUploadUgelMant(formData : FormData): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ValidateDocFichaUploadUgelMant}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    validateDocFichaOdenagedList(cficha : number, cdre : number): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ValidateDocFichaOdenagedList}?cficha=${cficha}&cdre=${cdre}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    validateDocOdenagedFichaIeList(request: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.validateDocOdenagedFichaIeList}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    validateDocFichaObservacionOdenagedMant(request: any): Observable<any> {
        return this.http.post(`${this._url}${MonitoreoPaths.ValidateDocFichaObservacionOdenagedMant}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
}