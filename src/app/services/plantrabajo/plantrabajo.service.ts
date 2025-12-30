import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { PlanTrabajoPaths } from './plantrabajo.paths';

@Injectable()

export class PlanTrabajoService {
    _url: string;
    headers: HttpHeaders;

    constructor(private http: HttpClient) {
        this._url = environment.urlApiOdenagedApp;
        this.headers = new HttpHeaders({
            'Authorization': '{data}',
            'Content-Type': 'application/json'
        });
    }

    listArchivo(cpriorizacion_configuracion: Number): Observable<any> {
        return this.http.post(`${this._url}${PlanTrabajoPaths.ListArchivo}?cpriorizacion_configuracion=${cpriorizacion_configuracion}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    mantArchivo(formData : FormData): Observable<any> {
        return this.http.post(`${this._url}${PlanTrabajoPaths.MantArchivo}`, formData)
        .pipe(map(r=>r)) as Observable<any>;
    }
}