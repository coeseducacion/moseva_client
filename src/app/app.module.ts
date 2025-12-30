import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { HomeRoutingModule } from './modules/home/home-view-component/home-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthGuard } from './shared/auth.guard';

//Components
import { LoginViewComponent } from './modules/login/login-view/login-view/login-view.component';

/*Monitoreo */
import { AdministracionFichaComponent } from './modules/monitoreo/ficha_monitoreo/encuesta_ficha/administracion-ficha/administracion-ficha.component';
import { MantenimientoFichaComponent } from './modules/monitoreo/ficha_monitoreo/encuesta_ficha/mantenimiento-ficha/mantenimiento-ficha.component';
import { AnualComponent } from './modules/monitoreo/ficha_monitoreo/reporte_ficha/anual/anual.component';
import { PriorizacionComponent } from './modules/monitoreo/ficha_monitoreo/reporte_ficha/priorizacion/priorizacion.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
/*Plan Multisectorial*/

import { HttpClientJsonpModule, JsonpInterceptor, JsonpClientBackend, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { HttpConfigInterceptor } from './interceptor/httpconfig.interceptor';
/*Usuario*/
import { UserService } from './services/user/user.service';
import { SecurityService } from './services/security/security.service';
import { UserAdapter } from './adapters/user/user.adapter';
import { HomeAdapter } from 'src/app/adapters/home/home.adapter';
import { MonitoreoAdapter } from './adapters/monitoreo/monitoreo.adapter';
import { SeguridadAdapter } from './adapters/seguridad/seguridad.adapter';

import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
/*Home*/
import { HomeModule } from './modules/home/home-view-component/home.module';


//Material
import {MatTableModule} from '@angular/material/table';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import {MatIconModule} from '@angular/material/icon';
import {MatGridListModule} from '@angular/material/grid-list';
import { MatInputModule } from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatToolbarModule} from '@angular/material/toolbar';
import { MatRadioModule } from '@angular/material/radio';
import {MatMenuModule} from '@angular/material/menu';
import { MatPaginatorModule } from '@angular/material/paginator';
import { ErrorStateMatcher } from '@angular/material/core';
import { SessionTimerComponent } from './services/session/session-timer/session-timer.component';


@NgModule({
  declarations: [
    AppComponent,
    AdministracionFichaComponent,
    MantenimientoFichaComponent,
    AnualComponent,
    PriorizacionComponent,
    LoginViewComponent,
  ],
  imports: [
    HttpClientJsonpModule,
    HttpClientModule,
    BrowserModule,
    AppRoutingModule,
    HomeRoutingModule,
    BrowserAnimationsModule,
    MatTableModule,
    MatSlideToggleModule,
    MatIconModule,
    MatGridListModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
    MatProgressSpinnerModule,
    MatRadioModule,
    MatToolbarModule,
    MatMenuModule,
    HomeModule,
    MatPaginatorModule
  ],
  providers: [
    UserService,
    SecurityService,
    UserAdapter,
    { provide: HTTP_INTERCEPTORS, useClass: HttpConfigInterceptor, multi: true },
    SessionTimerComponent,
    AuthGuard,
    HomeAdapter,
    MonitoreoAdapter,
    SeguridadAdapter,
    MatPaginator,
    MatSort,
    JsonpInterceptor,
    JsonpClientBackend,
    ErrorStateMatcher,
    { provide: LocationStrategy, useClass: HashLocationStrategy }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
