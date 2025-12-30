import { Component, OnInit } from '@angular/core';
import { ListModulesRequest } from 'src/app/agents/plataform/request/list_modules.request';
import { PlataformService } from '../../../services/plataform/plataform.service';
import { ListModulesResult } from 'src/app/agents/plataform/result/list_module.result';
import { Router } from '@angular/router';
import { delay } from 'rxjs/operators';
import { SecurityService } from 'src/app/services/security/security.service';
import { GetUserRequest } from 'src/app/agents/user/request/get_user.request';

@Component({
  selector: 'app-plataform-view',
  templateUrl: './plataform-view.component.html',
  styleUrls: ['./plataform-view.component.css']
})
export class PlataformViewComponent implements OnInit {
  modules: ListModulesResult[];
  loadingModule: number;

  constructor(private plataformService: PlataformService,
    private securityService: SecurityService,
    private router: Router) {
    this.modules = [];
    this.loadingModule = 0;

  }

  ngOnInit(): void {
    // this.startRefreshTokenTimer();
    this.loadModules();
  }

  loadModules(){
    let request = new ListModulesRequest();
    const user = localStorage.getItem('user');
    const authuser = localStorage.getItem('authUser');
    let cperfil = 0;
    let cusuario = 0;
    if(user != null) {
      let userJson = JSON.parse(user);
      cusuario = userJson.usuarioid;
    }
    if(authuser != null) {
      let authuserJson = JSON.parse(authuser);
      cperfil = authuserJson.cperfil;
    }
    request.Caplicativo = 1;
    request.Cperfil = cperfil;
    request.Cusuario = cusuario;
    this.plataformService.ListModules(request).subscribe((response) => {
      this.modules = response;
    });
  }
  // startRefreshTokenTimer() {
  //   setInterval(() => {
  //     const currentUser = this.securityService.currentUserValue;
  //     const currentUserId = this.securityService.currentUserIdsValue;
  //     let request : any = {};
  //     request.opc = "G";
  //     request.cusuario = currentUserId.usuarioid;
  //     request.username = currentUser.user;
  //     request.token = currentUser.token;
  //     request.refreshtoken = currentUser.refreshtoken;
  //     this.securityService.refreshToke(request).subscribe(res => {
  //       if(res.codigo === 200) {
  //         const requestf = new GetUserRequest();
  //         requestf.Cperfil = currentUser.cperfil;
  //         requestf.Caplicativo = 1;
  //         requestf.Cusuario = currentUserId.usuarioid;
  //         this.securityService.Login(requestf).subscribe(res => {
  //             sessionStorage.setItem('userT', res.user);
  //         });
  //       }
  //     }, error => {
  //     });
  //   }, 14 * 60 * 1000); // 14 minutes in milliseconds
  // }
  LoginModule(cformulario:number, controlador: string) {
    this.loadingModule = cformulario;
    setTimeout(() => {
      this.router.navigate([controlador,cformulario]);
  }, 1000);
  }

}
