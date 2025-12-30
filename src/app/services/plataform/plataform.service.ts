import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { ListModulesRequest } from 'src/app/agents/plataform/request/list_modules.request';
import { Observable } from 'rxjs';
import { PlataformPaths } from './plataform.paths';
import { map } from 'rxjs/operators';
import { ListModulesResponse } from 'src/app/agents/plataform/response/list_module.response';
import { ListModulesResult } from 'src/app/agents/plataform/result/list_module.result';
import { GetModuleRequest } from 'src/app/agents/home/request/get_module.request';
@Injectable()
export class PlataformService {
    _url:string;

    constructor(private http: HttpClient) {
        this._url = environment.urlApiOdenagedApp;
    }

    ListModules(request: ListModulesRequest) : Observable<ListModulesResult[]>{
        return this.http.post(`${this._url}${PlataformPaths.ListModules}`, request)
            .pipe(map(response => response)) as Observable<ListModulesResult[]>;
    }
    listMenu(request: GetModuleRequest): Observable<any> {
        return this.http.post(`${this._url}${PlataformPaths.ListMenu}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
}