import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot, NavigationExtras } from '@angular/router';
import { Observable } from 'rxjs';
import { SecurityService } from '../services/security/security.service';
import { GetUserRequest } from '../agents/user/request/get_user.request';
@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private router: Router, private securityService: SecurityService){ }

    canActivate(next: ActivatedRouteSnapshot,
        state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
        let getIsAuth: Boolean = false;
        let sperfil = this.securityService.currentUserValue.sperfil;

        if (sessionStorage.length > 0) {
            getIsAuth = this.securityService.currentUserValue != null && this.securityService.currentUserValue.Authenticated;
        }
        if (!getIsAuth) {
            let navigationExtras: NavigationExtras = {
                fragment: 'anchor'
            };

            this.router.navigate([''],navigationExtras);
            return false;
        }

        if (sessionStorage.length > 0) {
            getIsAuth = next.data.role.indexOf(sperfil) !== -1;
        }

        if(!getIsAuth){
            this.router.navigate(['plataform-view']);
            return false;
        }
        return true;
    }
}