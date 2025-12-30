import {
    HttpInterceptor,
    HttpRequest,
    HttpResponse,
    HttpHandler,
    HttpEvent,
    HttpErrorResponse
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { SecurityService } from '../services/security/security.service';
import { map, catchError, delay, finalize } from 'rxjs/operators';
import { MatDialog } from '@angular/material/dialog';
import { ExpiredComponent } from '../modules/modals/session/expired/expired.component';
import { GetUserRequest } from '../agents/user/request/get_user.request';
import { SessionTimerComponent } from '../services/session/session-timer/session-timer.component';

@Injectable()
export class HttpConfigInterceptor implements HttpInterceptor {
    private isDialogOpen = false;
    private contadorSession = 0;

    constructor(private securityService: SecurityService, public dialog: MatDialog,
        private sessionTimerService: SessionTimerComponent
    ) {
    }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        const currentUser = this.securityService.currentUserValue;
        const currentUserId = this.securityService.currentUserIdsValue;
        
        if(currentUser != null && currentUser.token != "" && currentUserId != null && currentUserId.usuarioid != 0){
            req = req.clone({
                setHeaders: {
                Authorization: `Bearer ${currentUser.token}`,
                'X-SESSION-ID': `${currentUserId.usuarioid}`
                }
            });
        }
        
        return next.handle(req).pipe(
            map(event => {
                if (event instanceof HttpResponse) {
                delay(2000);
                if(event.body.code === 555) {
                    this.securityService.logout();
                    return event;
                } else {
                    return event;
                }
                } else {
                return event;
                }
            }),
            catchError((err: HttpErrorResponse) => {
                if (err instanceof HttpErrorResponse && err.status === 401) {
                    this.handleUnauthorizedError();
                    return throwError(() => err);
                }
                
                return throwError(() => err);
            })
        ) as Observable<HttpEvent<any>>;
    }

    private handleUnauthorizedError(): void {
        // Evitar múltiples diálogos abiertos
        if (this.isDialogOpen) {
            return;
        }

        this.isDialogOpen = true;
        
        // Usar NgZone para asegurar que corre en el contexto de Angular
        setTimeout(() => {
            const currentUser = this.securityService.currentUserValue;
            
            if (currentUser && currentUser.token) {
            try {
                const payload = JSON.parse(atob(currentUser.token.split('.')[1]));
                const expirationTime = payload.exp * 1000;
                const isTokenExpired = expirationTime <= Date.now();
                
                if (isTokenExpired) {
                this.securityService.logout(); // Limpiar primero
                this.sessionTimerService.forceRelogin();
                } else {
                // Token válido pero error 401 - podría ser problema de permisos
                this.sessionTimerService.forceRelogin();
                }
            } catch (error) {
                this.sessionTimerService.forceRelogin();
            }
            } else {
            // No hay usuario autenticado
            this.sessionTimerService.forceRelogin();
            }
            
            this.isDialogOpen = false;
        }, 0);
    }
}
