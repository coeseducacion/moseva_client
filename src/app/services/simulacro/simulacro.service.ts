import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { SimulacroPaths } from "./simulacro.paths";
import { map } from "rxjs/operators";

@Injectable()
export class SimulacroService {
    _url: string;
    headers: HttpHeaders;
    
    constructor(private http: HttpClient) {
        this._url = environment.urlApiOdenagedApp;
        this.headers = new HttpHeaders({
            'Authorization': '{data}',
            'Content-Type': 'application/json'
        });
    }

    saveSimulacroMonitoreo(request: any): Observable<any> {
        return this.http.post(`${this._url}${SimulacroPaths.SaveSimulacroMonitoreo}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listSimulacroMonitoreo(cpriorizacion_configuracion: number): Observable<any> {
        return this.http.post(`${this._url}${SimulacroPaths.ListSimulacroMonitoreo}?cpriorizacion_configuracion=${cpriorizacion_configuracion}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    downlodadIE(cpriorizacion_configuracion : number): Observable<Blob> {
        return this.http.post(`${this._url}${SimulacroPaths.DownlodadIE}?cpriorizacion_configuracion=${cpriorizacion_configuracion}`, {},
        { headers: this.headers, responseType: 'blob' })
        .pipe(map(r=>r)) as Observable<Blob>;
    }
    listDreSimulacroMonitoreo(cpriorizacion_configuracion: number): Observable<any> {
        return this.http.post(`${this._url}${SimulacroPaths.ListDreSimulacroMonitoreo}?cpriorizacion_configuracion=${cpriorizacion_configuracion}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
}