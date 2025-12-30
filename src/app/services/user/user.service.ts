import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from 'src/environments/environment';
import { UserPaths } from './user.paths';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ItemDatosGeneralesViewModel } from "src/app/modules/home/viewmodels/item-datos-generales-viewmodel";
import { UserDateResponse } from "src/app/agents/user/response/list_user.response";

@Injectable()
export class UserService {
    production: boolean;
    _url : string;

    constructor(private http:HttpClient) {
        this.production = environment.production;
        this._url = environment.urlApiOdenagedApp;
    }

    UserDatos(request = null): Observable<ItemDatosGeneralesViewModel> {
        return this.http.post(`${this._url}${UserPaths.UserDate}`, request)
        .pipe(map(r=>r)) as Observable<ItemDatosGeneralesViewModel>;
    }
    UserById(usuarioId : Number): Observable<ItemDatosGeneralesViewModel> {
        return this.http.post(`${this._url}${UserPaths.UserById}?cusuario=${usuarioId}`, {})
        .pipe(map(r=>r)) as Observable<ItemDatosGeneralesViewModel>;
    }
    ListUser(): Observable<any> {
        return this.http.post(`${this._url}${UserPaths.ListUser}`, {})
        .pipe(map(r=>r)) as Observable<any>;
    }
    SaveDatosGenerales(request : UserDateResponse): Observable<any> {
        return this.http.post(`${this._url}${UserPaths.SaveDatosGenerales}`, request)
        .pipe(map(r=>r)) as Observable<any>;
    }
}
