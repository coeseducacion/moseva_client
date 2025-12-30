import { Component, Injectable, Injector, NgZone, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { fromEvent, merge, Subscription, timer } from 'rxjs';
import { ExpiredComponent } from 'src/app/modules/modals/session/expired/expired.component';
import { SecurityService } from '../../security/security.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-session-timer',
  templateUrl: './session-timer.component.html',
  styleUrls: ['./session-timer.component.css']
})
@Injectable({
  providedIn: 'root'
})

export class SessionTimerComponent {
  private readonly WARNING_DURATION_S = 60;
  private readonly INACTIVITY_THRESHOLD_MS = 30000;
  private readonly REFRESH_BUFFER_MS = 30000;
  private readonly MIN_TIME_FOR_REFRESH = 10000;

  private activityEvents$!: Subscription;
  private timerSubscription!: Subscription;
  private warningTimerSubscription!: Subscription;
  private expirationTimerSubscription!: Subscription;
  private autoRefreshTimerSubscription!: Subscription;
  
  private dialogRef: MatDialogRef<ExpiredComponent> | null = null;
  private _securityService?: SecurityService;

  private lastActivityTime: number = Date.now();
  private isRefreshing: boolean = false;
  private isRestarting: boolean = false;
  private lastRefreshAttempt: number = 0;

  constructor(private injector: Injector,
    private dialog: MatDialog,
    private router: Router,
    private ngZone: NgZone) { }

    private get securityService(): SecurityService {
      if (!this._securityService) {
        this._securityService = this.injector.get(SecurityService);
      }
      return this._securityService;
    }

    public start(): void {
      this.stop();

      this.recordActivity();
      
      const currentUser = this.securityService.currentUserValue;
      if (currentUser?.token) {
        try {
          const payload = JSON.parse(atob(currentUser.token.split('.')[1]));
          const expirationTime = payload.exp * 1000;
          const timeUntilExpiration = expirationTime - Date.now();
          
          if (timeUntilExpiration <= 0) {
            this.forceRelogin();
            return;
          }
          
          // Calcular tiempo para mostrar advertencia (60 segundos antes de expirar)
          const warningTime = timeUntilExpiration - (this.WARNING_DURATION_S * 1000);

          if (warningTime > 0) {
            // Programar la verificación de actividad/inactividad
            this.warningTimerSubscription = timer(warningTime).subscribe(() => {
              this.checkActivityAndDecideAction(timeUntilExpiration - warningTime);
            });
            
            // Programar expiración completa del token
            this.expirationTimerSubscription = timer(timeUntilExpiration).subscribe(() => {
              this.handleTokenExpiration();
            });
            
          } else {
            // Token está por expirar en menos de 60 segundos
            this.checkActivityAndDecideAction(timeUntilExpiration);
          }
        } catch (error) {
          console.error('Error analizando token:', error);
          this.forceRelogin();
        }
      }
      
      this.subscribeToActivity();
    }

    private handleTokenExpiration(): void {
      // Cerrar diálogo si está abierto
      if (this.dialogRef) {
        this.dialogRef.close('timeout');
        this.dialogRef = null;
      }
      
      // Verificar si el usuario está activo antes de forzar re-login
      const currentTime = Date.now();
      const timeSinceLastActivity = currentTime - this.lastActivityTime;
      
      // Si el usuario está activo (recientemente), intentar auto-refresh como última opción
      if (timeSinceLastActivity < 5000) { // Últimos 5 segundos
        this.autoRefreshToken(true); // Pasar flag de emergencia
      } else {
        this.forceRelogin();
      }
    }

    private checkActivityAndDecideAction(timeUntilExpiration: number): void {
      const currentTime = Date.now();
      const timeSinceLastActivity = currentTime - this.lastActivityTime;
      const timeSinceLastRefresh = currentTime - this.lastRefreshAttempt;
      
      // Evitar múltiples intentos de refresh muy seguidos (mínimo 5 segundos entre intentos)
      if (this.isRefreshing || timeSinceLastRefresh < 5000) {
        return;
      }
      
      if (timeSinceLastActivity >= this.INACTIVITY_THRESHOLD_MS) {
        // HAY INACTIVIDAD
        if (timeUntilExpiration > this.MIN_TIME_FOR_REFRESH) {
          this.forceWarning();
        } else {
          this.forceRelogin();
        }
      } else {
        // HAY ACTIVIDAD
        if (timeUntilExpiration > this.REFRESH_BUFFER_MS) {
          // Hay suficiente tiempo para programar auto-refresh
          this.scheduleAutoRefresh(timeUntilExpiration);
        } else if (timeUntilExpiration > 5000) {
          // Menos de 30 segundos pero más de 5 segundos
          this.autoRefreshToken();
        } else {
          // Menos de 5 segundos
          this.forceRelogin();
        }
      }
    }

    private scheduleAutoRefresh(timeUntilExpiration: number): void {
      // Cancelar cualquier auto-refresh anterior
      if (this.autoRefreshTimerSubscription) {
        this.autoRefreshTimerSubscription.unsubscribe();
      }
      
      // Calcular cuando refrescar (30 segundos antes de expirar)
      const refreshTime = Math.max(1000, timeUntilExpiration - this.REFRESH_BUFFER_MS);
      
      // Programar auto-refresh
      this.autoRefreshTimerSubscription = timer(refreshTime).subscribe(() => {
        this.autoRefreshToken();
      });
    }

    private autoRefreshToken(isEmergency: boolean = false): void {
      const currentTime = Date.now();
      
      // Verificar cooldown (mínimo 5 segundos entre intentos)
      if (this.isRefreshing || (currentTime - this.lastRefreshAttempt) < 5000) {
        return;
      }

      const currentUser = this.securityService.currentUserValue;
      const currentUserId = this.securityService.currentUserIdsValue;
      
      if (!currentUser || !currentUserId) {
        this.forceRelogin();
        return;
      }

      // Verificar que el token aún sea refrescable
      if (!this.canRefreshToken(currentUser.token)) {
        this.forceRelogin();
        return;
      }

      this.isRefreshing = true;
      this.lastRefreshAttempt = currentTime;
      
      let request: any = {
        opc: "G",
        cusuario: currentUserId.usuarioid,
        username: currentUser.user,
        token: currentUser.token,
        refreshtoken: currentUser.refreshtoken,
      };

      this.securityService.refreshToke(request).subscribe({
        next: (res) => {
          this.isRefreshing = false;
          
          if(res.codigo === 200) {
            this.updateUserAfterRefresh(res);
            
            // Esperar un momento antes de reiniciar para evitar loops
            setTimeout(() => {
              this.safeRestartTimer();
            }, 1000);
            
          } else {
            setTimeout(() => {
              this.forceRelogin();
            }, 1000);
          }
        },
        error: (error) => {
          this.isRefreshing = false;
          setTimeout(() => {
            if (!isEmergency) {
              this.forceRelogin();
            } else {
              this.openReloginDialog();
            }
          }, 1000);
        }
      });
    }

    private safeRestartTimer(): void {
      // Evitar múltiples reinicios simultáneos
      if (this.isRestarting) {
        return;
      }
      
      this.isRestarting = true;
      
      this.stop();
      
      // Pequeño delay para asegurar que todo se limpió
      setTimeout(() => {
        this.isRestarting = false;
        this.start();
      }, 500);
    }

    private recordActivity(): void {
      this.lastActivityTime = Date.now();
    }

    public stop(): void {
      if (this.activityEvents$) {
        this.activityEvents$.unsubscribe();
      }
      if (this.timerSubscription) {
        this.timerSubscription.unsubscribe();
      }
      if (this.warningTimerSubscription) {
        this.warningTimerSubscription.unsubscribe();
      }
      if (this.expirationTimerSubscription) {
        this.expirationTimerSubscription.unsubscribe();
      }
      if (this.autoRefreshTimerSubscription) {
        this.autoRefreshTimerSubscription.unsubscribe();
      }
      this.isRefreshing = false;
      this.isRestarting = false;
      this.closeDialog();
    }

  /**
   * Reinicia el temporizador de inactividad.
   */
  private resetTimer(): void {
    // No reiniciar si estamos en proceso de refresh o reinicio
    if (this.isRefreshing || this.isRestarting) {
      return;
    }
    
    this.recordActivity();
    this.stop();
    this.start();
  }

  public forceRelogin(): void {
      this.stop(); // Detener cualquier timer activo
      this.openReloginDialog();
  }

  public forceWarning(): void {
      this.stop(); // Detener cualquier timer activo
      this.openWarningDialog();
  }

  public getTimerStatus(): string {
      const currentUser = this.securityService.currentUserValue;
      if (!currentUser?.token) return 'NO_AUTHENTICATED';
      
      try {
          const payload = JSON.parse(atob(currentUser.token.split('.')[1]));
          const expirationTime = payload.exp * 1000;
          const timeUntilExpiration = expirationTime - Date.now();
          
          return `Token expira en ${Math.round(timeUntilExpiration / 1000)} segundos`;
      } catch (error) {
          return 'TOKEN_INVALID';
      }
  }

  /**
   * Se suscribe a los eventos de actividad del usuario en el DOM.
   */
  private subscribeToActivity(): void {
    this.ngZone.runOutsideAngular(() => {
      this.activityEvents$ = merge(
        fromEvent(window, 'mousemove'),
        fromEvent(window, 'keydown'),
        fromEvent(window, 'click'),
        fromEvent(window, 'scroll'),
        fromEvent(window, 'mousedown'),
        fromEvent(window, 'touchstart'),
        fromEvent(document, 'scroll')
      ).subscribe(() => {
        this.ngZone.run(() => {
          this.resetTimer();
        });
      });
    });
  }

  /**
   * Abre el modal de advertencia con una cuenta regresiva.
   */
   private openWarningDialog(): void {
    if (this.dialogRef) {
      return;
    }

    if (!this.isUserAuthenticated()) {
      this.openReloginDialog();
      return;
    }

    this.closeDialog();

    const currentUser = this.securityService.currentUserValue;
    
    if (this.canRefreshToken(currentUser?.token)) {
      this.dialogRef = this.dialog.open(ExpiredComponent, {
        data: { 
          countdown: this.WARNING_DURATION_S,
          canRefresh: true
        },
        width: '400px',
        disableClose: true,
      });

      this.dialogRef.afterClosed().subscribe(result => {
        this.dialogRef = null;
        
        if (result === 'stay') {
          // Usuario hizo clic en "Permanecer conectado" - refrescar token
          this.refreshTokenAndReset();
        } else if (result === 'relogin') {
          this.openReloginDialog();
        } else if (result === 'timeout') {
          this.securityService.logout();
        } else {
          this.securityService.logout();
        }
      });
      
    } else {
      this.openReloginDialog();
    }
  }

  private canRefreshToken(token?: string): boolean {
    if (!token) {
      return false;
    }
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expirationTime = payload.exp * 1000;
      const timeUntilExpiration = expirationTime - Date.now();
      
      // Permitir refresh solo si el token no ha expirado completamente
      // o está en un margen muy pequeño (5 segundos) después de expirar
      const canRefresh = timeUntilExpiration > -5000;
      
      return canRefresh;
    } catch (error) {
      console.error('Error verificando token para refresh:', error);
      return false;
    }
  }

  private openReloginDialog(): void {
    this.closeDialog();
    
    // DETENER todos los timers antes de abrir re-login
    this.stop();
    
    this.dialogRef = this.dialog.open(ExpiredComponent, {
      data: { 
        countdown: 0, // Sin modo advertencia
        canRefresh: false 
      },
      width: '400px',
      disableClose: true,
    });

    this.dialogRef.afterClosed().subscribe((result) => {
      if (result === true) {
        // Re-login exitoso, reiniciar timer
        this.start();
      } else {
        this.securityService.logout();
      }
      this.dialogRef = null; // IMPORTANTE: Limpiar referencia
    });
  }

  private refreshTokenAndReset(): void {
    const currentUser = this.securityService.currentUserValue;
    const currentUserId = this.securityService.currentUserIdsValue;
    
    if (!currentUser || !currentUserId) {
      this.openReloginDialog();
      return;
    }

    // Verificación adicional antes del refresh
    if (!this.canRefreshToken(currentUser.token)) {
      this.openReloginDialog();
      return;
    }

    let request: any = {
      opc: "G",
      cusuario: currentUserId.usuarioid,
      username: currentUser.user,
      token: currentUser.token,
      refreshtoken: currentUser.refreshtoken,
    };

    this.securityService.refreshToke(request).subscribe({
      next: (res) => {
        if(res.codigo === 200) {
          
          this.updateUserAfterRefresh(res);
          
          this.resetTimer();
          
        } else {
          this.openReloginDialog();
        }
      },
      error: (error) => {
        this.openReloginDialog();
      }
    });
  }

  private closeDialog(): void {
    if (this.dialogRef) {
      this.dialogRef.close();
      this.dialogRef = null;
    }
  }

  private updateUserAfterRefresh(refreshResponse: any): void {
    const currentUser = this.securityService.currentUserValue;
    if (currentUser && refreshResponse.accesstoken) {
      // Actualizar el objeto de usuario con los nuevos tokens
      currentUser.token = refreshResponse.accesstoken;
      currentUser.refreshtoken = refreshResponse.refreshtoken;
      
      // Guardar en localStorage
      localStorage.setItem('authUser', JSON.stringify(currentUser));
    }
  }

  private isUserAuthenticated(): boolean {
    const currentUser = this.securityService.currentUserValue;
    
    if (!currentUser || !currentUser.token) {
      return false;
    }
    
    // Verificar que el token no esté expirado
    try {
      const payload = JSON.parse(atob(currentUser.token.split('.')[1]));
      const expirationTime = payload.exp * 1000;
      const isTokenValid = expirationTime > Date.now();
      
      return isTokenValid;
    } catch (error) {
      return false;
    }
  }

  private isTokenAboutToExpire(token?: string): boolean {
    return !this.canRefreshToken(token);
  }

}
