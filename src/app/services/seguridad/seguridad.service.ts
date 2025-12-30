import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { SeguridadPaths } from "./seguridad.paths";
import { map } from "rxjs/operators";

@Injectable()
export class SeguridadService {
    _url: string;
    headers: HttpHeaders;

    constructor(private http: HttpClient) {
        this._url = environment.urlApiOdenagedApp;
        this.headers = new HttpHeaders({
            'Authorization': '{data}',
            'Content-Type': 'application/json'
        });
    }

    listIeDispositivos(anio : number, cperfil : number): Observable<any> {
        return this.http.post(`${this._url}${SeguridadPaths.ListIesPorDispositivo}?anio=${anio}&cperfil=${cperfil}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listIeAprobacionActa(anio : number, cperfil : number, cdre : Number): Observable<any> {
        return this.http.post(`${this._url}${SeguridadPaths.ListIeAprobacionActa}?anio=${anio}&cperfil=${cperfil}&cdre=${cdre}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveActaDispositivo(formData : FormData) {
        return this.http.post(`${this._url}${SeguridadPaths.SaveActaDispositivo}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    deleteFileDispositivo(request : any) {
        return this.http.post(`${this._url}${SeguridadPaths.DeleteActaDispositivo}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    savePlanoDispositivo(formData : FormData) {
        return this.http.post(`${this._url}${SeguridadPaths.SavePlanoDispositivo}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
    deletePlanoDispositivo(request : any) {
        return this.http.post(`${this._url}${SeguridadPaths.DeletePlanoDispositivo}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    updateActaDispositivo(request : any) {
        return this.http.post(`${this._url}${SeguridadPaths.UpdateActaDispositivo}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    exportActaDispositivo(request : any): Observable<Blob> {
        return this.http.post(`${this._url}${SeguridadPaths.ExportActaDispositivo}`, request,
            { headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<Blob>;
    }
    listObservacionesActa(cacta_dispositivo : number): Observable<any> {
        return this.http.post(`${this._url}${SeguridadPaths.ListObservacionesActa}?cacta_dispositivo=${cacta_dispositivo}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listDetalleActa(cacta_dispositivo : number): Observable<any> {
        return this.http.post(`${this._url}${SeguridadPaths.ListDetalleActa}?cacta_dispositivo=${cacta_dispositivo}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listReporteAvanceDispositivos(anio : number): Observable<any> {
        return this.http.post(`${this._url}${SeguridadPaths.ListReporteAvanceDispositivos}?anio=${anio}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listPlanosSubidos(anio : number, cperfil : number, cdre : Number): Observable<any> {
        return this.http.post(`${this._url}${SeguridadPaths.ListPlanosSubidos}?anio=${anio}&cperfil=${cperfil}&cdre=${cdre}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listObservacionesPlano(cplano : number): Observable<any> {
        return this.http.post(`${this._url}${SeguridadPaths.ListObservacionesPlano}?cplano=${cplano}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
}
