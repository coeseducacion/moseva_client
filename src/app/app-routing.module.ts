import { NgModule } from '@angular/core';
import { RouterModule, Routes, ExtraOptions } from '@angular/router';
import { HomeViewComponentComponent } from './modules/home/home-view-component/home-view-component.component';
import { LoginViewComponent } from './modules/login/login-view/login-view/login-view.component';
import { AuthGuard } from './shared/auth.guard';

const routerOptions: ExtraOptions = {
  scrollPositionRestoration: 'enabled',
  //anchorScrolling: 'enabled',
  scrollOffset: [0, 64],
};

const routes: Routes = [
  {path: '', component: LoginViewComponent},
  {
    path: 'home', component: HomeViewComponentComponent,
    canActivate:[AuthGuard],
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, routerOptions)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
