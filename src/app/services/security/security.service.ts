import { Injectable, Injector } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { LoginRequest } from 'src/app/agents/user/request/list_login.request';
import { SecurityPaths } from './security.paths';
import { map } from 'rxjs/operators';
import { UserDateResponse } from 'src/app/agents/user/response/list_user.response';
import { AuthenticateUserResponse } from 'src/app/agents/security/response/authenticateuser.response';
import { Router } from '@angular/router';
import { GetUserRequest } from 'src/app/agents/user/request/get_user.request';
import { ModalService } from '../modal/modal.service';
import { ExpiredComponent } from 'src/app/modules/modals/session/expired/expired.component';
import { MatDialog } from '@angular/material/dialog';
import { SessionTimerComponent } from '../session/session-timer/session-timer.component';
@Injectable({
  providedIn: 'root'
})
export class SecurityService {
    private currentUserSubject: BehaviorSubject<UserDateResponse>;
    private currentUserIdsSubject: BehaviorSubject<AuthenticateUserResponse>;
    public currentUser: Observable<UserDateResponse>;
    private JsonString: any;
    private authenticated: boolean;
    private token: string;
    private refreshtoken: string;

    _urlSecurity: string;
    private _sessionTimerService: SessionTimerComponent;

    constructor(private http:HttpClient, private router: Router,
        private sessionTimerService: SessionTimerComponent,
        public dialog: MatDialog,
        public modalService : ModalService) {
        this.JsonString = null;
        this._urlSecurity = environment.urlApiOdenagedApp;

        this.currentUserSubject = new BehaviorSubject({} as UserDateResponse);
        this.currentUserIdsSubject = new BehaviorSubject({} as AuthenticateUserResponse);
        this.currentUser = this.currentUserSubject.asObservable();
        this.authenticated = false;
        this.token = "";
        this.refreshtoken = "";
        this._sessionTimerService = sessionTimerService;
    }

    public get currentUserValue(): UserDateResponse {
        this.JsonString = localStorage.getItem('authUser');
        this.currentUserSubject = new BehaviorSubject<UserDateResponse>(JSON.parse(this.JsonString));
        return this.currentUserSubject.value;
    }

    public get currentUserIdsValue(): AuthenticateUserResponse {
        this.JsonString = localStorage.getItem('user');
        this.currentUserIdsSubject = new BehaviorSubject<AuthenticateUserResponse>(JSON.parse(this.JsonString));
        return this.currentUserIdsSubject.value;
    }

    validateLogin(request: LoginRequest): Observable<AuthenticateUserResponse> {
        return this.http.post(`${this._urlSecurity}${SecurityPaths.ValidateLogin}`, request)
        .pipe(map((response: any) => {
            this.authenticated = response.authenticated;
            this.token = response.token;
            this.refreshtoken = response.refreshtoken;
            this.sessionTimerService.start();
            return response;
        })) as Observable<AuthenticateUserResponse>;
    }

    Login(request: GetUserRequest): Observable<UserDateResponse> {
        return this.http.post(`${this._urlSecurity}${SecurityPaths.Login}`, request)
        .pipe(map((response: any) => {
            response.Authenticated = this.authenticated;
            response.token = this.token;
            response.refreshtoken = this.refreshtoken;
            response.cperfil = request.Cperfil;
            localStorage.setItem('authUser', JSON.stringify(response));
            this.currentUserSubject.next(response);
            
            this.sessionTimerService.start();
            
            return response;
        })) as Observable<UserDateResponse>;
    }

    refreshToke(request: any): Observable<any> {
        return this.http.post(`${this._urlSecurity}${SecurityPaths.Refreshtoken}`, request)
        .pipe(map((response: any) => {
            if(response.codigo === 200) {
            this.authenticated = true;
            this.token = response.accesstoken;
            this.refreshtoken = response.refreshtoken;
            
            const currentUser = this.currentUserValue;
            if (currentUser) {
                const updatedUser = {
                ...currentUser,
                token: response.accesstoken,
                refreshtoken: response.refreshtoken
                };
                
                localStorage.setItem('authUser', JSON.stringify(updatedUser));
                this.currentUserSubject.next(updatedUser);
                
            }
            
            } else {
            
            this.authenticated = false;
            this.token = "";
            this.refreshtoken = "";
            
            localStorage.removeItem('authUser');
            this.currentUserSubject.next({} as UserDateResponse);
            }
            return response;
        })) as Observable<any>;
    }

    logout() {
        this.sessionTimerService.stop();
        localStorage.removeItem('authUser');
        localStorage.removeItem('user');
        sessionStorage.clear();
        this.currentUserSubject.next({} as UserDateResponse);

        setTimeout(() => {
            this.router.navigate(['']);
            this.modalService.showModalLoader(false);
        }, 500);
    }

    isAuthenticated(): boolean {
        const user = this.currentUserValue;
        return !!(user && user.token);
    }
}