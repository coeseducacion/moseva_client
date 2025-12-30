import { Injectable } from '@angular/core';
import { HttpClientJsonpModule, JsonpClientBackend, HttpHeaders, HttpClient, JsonpInterceptor } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { MetasFisicasPaths } from './metas-fisicas.paths';
import { ListUgelCogirede } from 'src/app/agents/territorio/response/list-ugel-cogirede.response';
import { SaveccionesRequest } from 'src/app/agents/territorio/request/save-acciones-cogirede.request';
import { ListUgelPgrd } from 'src/app/agents/territorio/response/list-ugel-pgrd.response';
import { SaveccionesPgrdRequest } from 'src/app/agents/territorio/request/save-acciones-pgrd.request';
import { ListUgelPco } from 'src/app/agents/territorio/response/list-ugel-pco.response';
import { SaveccionesPcoRequest } from 'src/app/agents/territorio/request/save-acciones-pco.request';
import { SaveMetasFormacionanulRequest } from 'src/app/agents/territorio/request/save-metas-formacion-anual.request';
import { ListUgelPc } from 'src/app/agents/territorio/response/list-ugel-pc.response';
import { SaveAccionesPcRequest } from 'src/app/agents/territorio/request/save-acciones-pc.request';
import { SaveMetasCampaniaDetalleRequest } from 'src/app/agents/territorio/request/save-metas-campania-detalle.request';
import { ItemTableFormacionViewModel } from 'src/app/modules/territorio/viewmodels/item-table-formacion.viewmodel';
import { ItemLocalesPriorizadosViewModel } from 'src/app/modules/territorio/viewmodels/item-locales-priorizados.viewmodel';
import { ItemTableDispositivosViewmodel } from 'src/app/modules/territorio/viewmodels/item-table-dispositivos.viewmodel';
import { ListUgelPIE } from 'src/app/agents/territorio/response/list-ugel-pie.response';


@Injectable()
export class MetasFisicasService {
    _url: string;
    headers: HttpHeaders;

    constructor(private http: HttpClient) {
        this._url = environment.urlApiOdenagedApp;
        this.headers = new HttpHeaders({
            'Authorization': '{data}',
            'Content-Type': 'application/json'
        });
    }

    listPeriodoAnual(): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListPeriodoAnual}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listPeriodoTrimestral(periodo : number): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListPeriodoTrimestral}?periodo=${periodo}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listMetaFisicaPorPeriodo(periodo : number): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListMetasPorPeriodo}?trimestreid=${periodo}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listMetaPresupPorPeriodo(periodo : number): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListMetasPresupPorPeriodo}?trimestreid=${periodo}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listUgel(cmap : number, dreid : number): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListUgelPorRegion}?metaperiodoid=${cmap}&dreid=${dreid}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listUgelCogirede(cmap : number): Observable<ListUgelCogirede[]> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListAccionesCogirede}?metaperiodoid=${cmap}`, {})
        .pipe(map(r=>r)) as Observable<ListUgelCogirede[]>;
    }
    saveCogirede(formData : FormData): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.SaveAccionesCogirede}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    cleanCogirede(periodo : number): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.CleanAccionesCogirede}?trimestreid=${periodo}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listUgelPgrd(cmap : number): Observable<ListUgelPgrd[]> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListAccionesPgrd}?metaperiodoid=${cmap}`, {})
        .pipe(map(r=>r)) as Observable<ListUgelPgrd[]>;
    }
    savePgrd(formData : FormData): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.SaveAccionesPgrd}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    cleanPgrd(periodo : number): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.CleanAccionesPgrd}?trimestreid=${periodo}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listUgelPco(cmap : number): Observable<ListUgelPco[]> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListAccionesPco}?metaperiodoid=${cmap}`, {})
        .pipe(map(r=>r)) as Observable<ListUgelPco[]>;
    }
    savePco(formData : FormData): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.SaveAccionesPco}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    cleanPco(periodo : number): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.CleanAccionesPco}?trimestreid=${periodo}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listUgelPIE(cmap : number): Observable<ListUgelPIE[]> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListAccionesPie}?metaperiodoid=${cmap}`, {})
        .pipe(map(r=>r)) as Observable<ListUgelPIE[]>;
    }
    savePlanIE(request : any): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.SaveAccionesPlanIE}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveMetaFormacionAnual(request : SaveMetasFormacionanulRequest): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.SaveMetaFormacionAnual}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    uploadCogirede(formData : FormData): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.UploadCogirede}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listUgelPc(cmap : number): Observable<ListUgelPc[]> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListAccionesPc}?metaperiodoid=${cmap}`, {})
        .pipe(map(r=>r)) as Observable<ListUgelPc[]>;
    }
    savePc(formData : FormData): Observable<any> {
        // saveCogirede(request : FormData): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.SaveAccionesPc}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveCampania(request : SaveMetasFormacionanulRequest): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.SaveCampania}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    getCampaniaAnual(metaavanceid : number): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.GetCampaniaAnual}?metaavanceid=${metaavanceid}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listCampaniaDetalle(request : any): Observable<any[]> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListCampaniaDetalle}`, request)
        .pipe(map(r=>r)) as Observable<any[]>;
    }
    saveCampaniaDetalle(request : SaveMetasCampaniaDetalleRequest): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.SaveCampaniaDetalle}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listFormacionEjecucion(request : any): Observable<ItemTableFormacionViewModel[]> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListFormacionEjecucion}`, request)
        .pipe(map(r=>r)) as Observable<ItemTableFormacionViewModel[]>;
    }
    uploadFormacionDre(formData : FormData): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.UploadFormacionDre}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    uploadFormacionIe(formData : FormData): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.UploadFormacionIe}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    getLocalesPriorizados(metaperiodoid : number, dreid : number): Observable<ItemLocalesPriorizadosViewModel[]> {
        return this.http.post(`${this._url}${MetasFisicasPaths.GetSeguridadEjecucion}?metaperiodoid=${metaperiodoid}&dreid=${dreid}`, {})
        .pipe(map(r=>r)) as Observable<ItemLocalesPriorizadosViewModel[]>;
    }
    getDispositivos(metaperiodoid : number): Observable<ItemTableDispositivosViewmodel[]> {
        return this.http.post(`${this._url}${MetasFisicasPaths.GetDispositivos}?metaperiodoid=${metaperiodoid}`, {})
        .pipe(map(r=>r)) as Observable<ItemTableDispositivosViewmodel[]>;
    }
    saveDispositivo(request : any): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.SaveDispositivo}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    getDispositivoProgramado(metaid : number, dreid : number): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.GetDispositivoProgramado}?metaid=${metaid}&dreid=${dreid}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveProgramacionDispositivo(request : any): Observable<any> {
        // saveCogirede(request : FormData): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.SaveProgramacionDispositivo}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    deleteDispositivo(metasseguridadid : number): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.DeleteDispositivo}?metasseguridadid=${metasseguridadid}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    getKitsDispositivos(metasseguridadid : number): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.GetKitsDispositivos}?metasseguridadid=${metasseguridadid}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveDetailDispositivos(request : any): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.SaveDetailDispositivos}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    downlodadErrorDre(request : any): Observable<Blob> {
        return this.http.post(`${this._url}${MetasFisicasPaths.DownlodadInvalidDre}`, request,
        { headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<Blob>;
    }
    downlodadErrorIE(request : any): Observable<Blob> {
        return this.http.post(`${this._url}${MetasFisicasPaths.DownlodadInvalidIe}`, request,
        { headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<Blob>;
    }
    savePresupuestalesTrimestre(request : any): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.SavePresupuestalesTrimestre}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    exportarReporteTrimestral(request: any ): Observable<Blob> {
        return this.http.post(`${this._url}${MetasFisicasPaths.DownloadReporte}`, request
        ,{ headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<any>;
    }
    getResumenReporte(periodo : number): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.GetResumenReporte}?periodotrimestreid=${periodo}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listRevisionPeriodoTrimestral(request : any): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListRevisionPeriodoTrimestral}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listEmss(request : any): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListEmss}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listEmergencia(request : any): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListEmergencia}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveEmss(formData : FormData): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.SaveEmss}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    syncFisicoMef(request : any): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.SyncFisicoMef}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    exportFormacion(anio : number): Observable<Blob> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ExportFormacion}?anio=${anio}`, {},
        { headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<Blob>;
    }
    exportDispositivo(anio : number): Observable<Blob> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ExportDispositivo}?anio=${anio}`, {},
        { headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<Blob>;
    }
    saveSyncMef(request : any){
        return this.http.post(`${this._url}${MetasFisicasPaths.SaveSyncMef}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    exportMef(request : any): Observable<Blob> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ExportExcelMef}`, request,
        { headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<Blob>;
    }
    listAnioMeta(request : any){
        return this.http.post(`${this._url}${MetasFisicasPaths.ListAnioMeta}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listPeriodoTrimestre(cperiodo : Number){
        return this.http.post(`${this._url}${MetasFisicasPaths.ListPeriodoById}?cperiodo=${cperiodo}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    savePeriodo(request : any){
        return this.http.post(`${this._url}${MetasFisicasPaths.SavePeriodo}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    savePeriodoTrimestre(request : any){
        return this.http.post(`${this._url}${MetasFisicasPaths.SavePeriodoTrimestre}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveStateRegionTrimestre(request : any){
        return this.http.post(`${this._url}${MetasFisicasPaths.SaveStateRegionTrimestre}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveStateProgramationRegion(request : any){
        return this.http.post(`${this._url}${MetasFisicasPaths.saveStateProgramationRegion}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    syncDispositivo(anio : number){
        return this.http.post(`${this._url}${MetasFisicasPaths.SyncDispositivo}?anio=${anio}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    syncDispositivoporDre(anio : number, cdre : number){
        return this.http.post(`${this._url}${MetasFisicasPaths.SyncDispositivoporDre}?anio=${anio}&cdre=${cdre}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listMetasProgramacion(cperiodo_anio : number, periodo : number): Observable<any> {
        return this.http.post(`${this._url}${MetasFisicasPaths.ListMetasProgramacion}?cperiodo_anio=${cperiodo_anio}&periodo=${periodo}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    downloadProgramacion(cperiodo_anio : number, anio : number): Observable<Blob> {
        return this.http.post(`${this._url}${MetasFisicasPaths.DownloadProgramacion}?cperiodo_anio=${cperiodo_anio}&anio=${anio}`, {}
        ,{ headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<any>;
    }
    downloadEmss(request : number): Observable<Blob> {
        return this.http.post(`${this._url}${MetasFisicasPaths.DownloadEmss}`, request
        ,{ headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<any>;
    }
}