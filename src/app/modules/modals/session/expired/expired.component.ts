import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { interval, Subscription } from 'rxjs';
import { take } from 'rxjs/operators';
import { UserAdapter } from 'src/app/adapters/user/user.adapter';
import { GetUserRequest } from 'src/app/agents/user/request/get_user.request';
import { LoginRequest } from 'src/app/agents/user/request/list_login.request';
import { ItemComboViewModel } from 'src/app/modules/login/viewmodels/item-combo.viewmodel';
import { ModalService } from 'src/app/services/modal/modal.service';
import { SecurityService } from 'src/app/services/security/security.service';

@Component({
  selector: 'app-expired',
  templateUrl: './expired.component.html',
  styleUrls: ['./expired.component.css']
})
export class ExpiredComponent implements OnInit {
  validateSession: boolean = true;
  hide = true;
  login: boolean;
  form: FormGroup;
  comboPerfil: ItemComboViewModel[];
  loadperfil: boolean;
  usuarioId: number;

  // --- Propiedades para el MODO ADVERTENCIA ---
  isWarningMode: boolean;
  countdown: number;
  canRefresh: boolean = true;
  private countdownSubscription!: Subscription;

  constructor( public dialogRef: MatDialogRef<ExpiredComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private securityService: SecurityService,
    private userAdapter: UserAdapter,
    public modalService: ModalService
  ) {
      this.isWarningMode = data && data.countdown > 0;
      this.countdown = this.isWarningMode ? data.countdown : 0;
      this.canRefresh = data?.canRefresh !== false;
      
      this.login = false;
      this.form = this.fb.group({
        user: ['', Validators.required],
        password: ['', Validators.required],
        cperfil: [null]
      });
      this.comboPerfil = [];
      this.loadperfil = false;
      this.usuarioId = 0;
  }

  ngOnInit(): void {
    if (this.isWarningMode) {
      this.startCountdown();
    }
  }

  startCountdown(): void {
    this.countdownSubscription = interval(1000)
      .pipe(take(this.countdown))
      .subscribe({
        next: () => this.countdown--,
        complete: () => this.dialogRef.close()
      });
  }

  stay(): void {
    if (this.canRefresh) {
      this.dialogRef.close('stay');
    } else {
      this.dialogRef.close('relogin');
    }
  }

  doLogout(): void {
    this.dialogRef.close();
  }

  sessionActive() {
    this.validateSession = true;
    this.login = true;
    this.loadperfil = false;
    let request = new LoginRequest();
    request.user = this.form.value.user;
    request.password = this.form.value.password;
    this.securityService.validateLogin(request).subscribe({
      next: res => {
        this.login = false;
        if (res.authenticated) {
          this.comboPerfil = this.userAdapter.vieModelCombo(res);
          localStorage.setItem('user', JSON.stringify(res));
          this.usuarioId = res.usuarioid;
          if (res.perfiles.length > 1) {
            this.loadperfil = true;
          } else {
            const perfilUnico = { value: this.comboPerfil[0].value };
            this.Login({ value: perfilUnico.value });
          }
        } else {
          this.validateSession = false;
        }
      },
      error: () => {
        this.login = false;
        this.validateSession = false;
      }
    });
  }

  Login(event: any) {
    const cperfil = event.value || this.form.value.cperfil;
    const request = new GetUserRequest();
    request.Cperfil = cperfil;
    request.Caplicativo = 1;
    request.Cusuario = this.usuarioId;
    this.securityService.Login(request).subscribe(res => {
      sessionStorage.setItem('userT', res.user);
      this.dialogRef.close(true);
    });
  }

  stopPropagation(e: any) {
    if (e.keyCode === 13) {
      e.preventDefault();
    }
  }

  ngOnDestroy(): void {
    if (this.countdownSubscription) {
      this.countdownSubscription.unsubscribe();
    }
  }

}
