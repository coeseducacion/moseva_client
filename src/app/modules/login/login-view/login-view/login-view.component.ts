import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm, Validators } from '@angular/forms';
import { SecurityService } from 'src/app/services/security/security.service';
import { UserAdapter } from 'src/app/adapters/user/user.adapter';
import { LoginRequest } from 'src/app/agents/user/request/list_login.request';
import { GetUserRequest } from 'src/app/agents/user/request/get_user.request';
import { ItemComboViewModel } from '../../viewmodels/item-combo.viewmodel';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login-view',
  templateUrl: './login-view.component.html',
  styleUrls: ['./login-view.component.css']
})
export class LoginViewComponent implements OnInit {
  hide = true;
  form : FormGroup;
  loading = false;
  loadperfil = false;
  viewcperfil:string;
  comboPerfil: ItemComboViewModel[];
  usuarioId:number;
  hidePassword : boolean;


  constructor(private fb: FormBuilder,
    private securityService: SecurityService,
    private userAdapter : UserAdapter,
    private route: ActivatedRoute,
    private router: Router) {
    this.form = this.fb.group({
      user : ['',Validators.required],
      password :['',Validators.required],
      cperfil :['']
    })
    this.comboPerfil = [];
    this.viewcperfil = "";
    this.usuarioId = 0;
    this.hidePassword = true;
  }

  ngOnInit(): void {
  }

  openFlagSidenav(){
  }
  stopPropagation(e:any) {
    if(e.keyCode === 13){
      e.preventDefault();
    }
  }

  get hasProfiles(): boolean {
    return this.comboPerfil.length > 0;
  }

  validateUser() {
    const user = this.form.value.user;
    const password = this.form.value.password;
    let request = new LoginRequest();
    request.user = user;
    request.password = password;
    this.loadperfil = true;
    this.securityService.validateLogin(request).subscribe(res => {
      sessionStorage.clear();
      if(res.authenticated) {
        localStorage.setItem('user', JSON.stringify(res));
        this.usuarioId = res.usuarioid;
        this.comboPerfil = this.userAdapter.vieModelCombo(res);
        if(this.comboPerfil.length == 1){
          var event_perfil = {
            value: this.comboPerfil[0].value
          };
          this.Login(event_perfil);
        } else {
          this.loadperfil = false;
        }
      } else {
        this.loadperfil = false;
        this.comboPerfil=[];
        this.usuarioId = 0;
        if(res.usuarioid == -1) {
          alert('Error de conexion, intente nuevamente en unos segundos')
        } else {
          alert('Usuario no existe o Contraseña Incorrecta')
        }
      }
    })
    
  }
  Login(event:any) {
    this.loading = true;
    const cperfil = event.value;
    const request = new GetUserRequest();
    request.Cperfil = cperfil;
    request.Caplicativo = 1;
    request.Cusuario = this.usuarioId;
    this.securityService.Login(request).subscribe(res => {
      sessionStorage.setItem('userT', res.user);
      this.router.navigate(['plataform-view']);
    });
  }

  togglePasswordVisibility() {
    this.hidePassword = !this.hidePassword;
  }

}
