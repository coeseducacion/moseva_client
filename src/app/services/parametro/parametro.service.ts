import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { ParametroPaths } from './parametro.paths';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { Observable } from 'rxjs';
import { ListParametroResponse } from 'src/app/agents/parametros/response/list-parametro.response';
import { map } from 'rxjs/operators';
import { GetPermisoRequest } from 'src/app/agents/parametros/request/get-permiso.request';
import { GetPermisoResponse } from 'src/app/agents/parametros/response/list-permiso.response';
import { ListPerfil } from 'src/app/agents/security/response/authenticateuser.response';

@Injectable()

export class ParametroService {
    _url: string;

    constructor(private http: HttpClient) {
        this._url = environment.urlApiOdenagedApp;
    }

    listParametros(request: GetParametroRequest): Observable<ListParametroResponse[]> {
        return this.http.post(`${this._url}${ParametroPaths.ListParametro}`, request)
        .pipe(map(r=>r)) as Observable<ListParametroResponse[]>;
    }
    listPermisos(request: GetPermisoRequest): Observable<GetPermisoResponse[]> {
        return this.http.post(`${this._url}${ParametroPaths.ListPermiso}`, request)
        .pipe(map(r=>r)) as Observable<GetPermisoResponse[]>;
    }
    listPerfil(): Observable<ListPerfil[]> {
        return this.http.post(`${this._url}${ParametroPaths.ListPerfil}`,{})
        .pipe(map(r=>r)) as Observable<ListPerfil[]>;
    }
    listPeligros(): Observable<any> {
        return this.http.post(`${this._url}${ParametroPaths.ListPeligros}`,{})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listUgelPorUsuario(): Observable<any> {
        return this.http.post(`${this._url}${ParametroPaths.ListUgelPorUsuario}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listDre(): Observable<any> {
        return this.http.post(`${this._url}${ParametroPaths.ListDre}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    listDispositivos(): Observable<any> {
        return this.http.post(`${this._url}${ParametroPaths.ListDispositivos}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    saveParametros(request : any): Observable<any> {
        return this.http.post(`${this._url}${ParametroPaths.UpdateParametro}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
    listUrlOneDrive(cperfil : number): Observable<any> {
        return this.http.post(`${this._url}${ParametroPaths.ListUrlDocumentbyUgel}?cperfil=${cperfil}`, {})
        .pipe(map(r=>r)) as Observable<any[]>;
    }
}