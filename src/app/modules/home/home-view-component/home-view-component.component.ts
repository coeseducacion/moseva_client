import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SecurityService } from 'src/app/services/security/security.service';
import { Subscription } from 'rxjs';
import { NestedTreeControl } from '@angular/cdk/tree';
import { MatTreeNestedDataSource } from '@angular/material/tree';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { GetModuleRequest } from 'src/app/agents/home/request/get_module.request';
import { HomeAdapter } from 'src/app/adapters/home/home.adapter';
import { ModalService } from 'src/app/services/modal/modal.service';
import { PlataformService } from 'src/app/services/plataform/plataform.service';
import { MatDialog } from '@angular/material/dialog';
import { DatosGeneralesModalComponent } from '../modals/datos-generales-modal/datos-generales-modal.component';
import { ItemDatosGeneralesViewModel } from '../viewmodels/item-datos-generales-viewmodel';
import { UserService } from 'src/app/services/user/user.service';
import { CambioPasswordModalComponent } from '../modals/cambio-password-modal/cambio-password-modal.component';

interface FoodNode {
  name: string;
  children?: FoodNode[];
}

@Component({
  selector: 'app-home-view-component',
  templateUrl: './home-view-component.component.html',
  styleUrls: ['./home-view-component.component.css']
})
export class HomeViewComponentComponent implements OnInit, OnDestroy {
  loader:boolean = false;
  private _routerSub = Subscription.EMPTY;
  openSidenav:boolean = false;
  treeControl = new NestedTreeControl<FoodNode>(node => node.children);
  dataSource = new MatTreeNestedDataSource<FoodNode>();
  formularioId : Number;
  titlePeriodo : string;

  constructor(private securityService: SecurityService,
    private monitoreoService : MonitoreoService,
    private userService : UserService,
    public dialog: MatDialog,
    private route: ActivatedRoute,
    private homeAdapter: HomeAdapter,
    private router: Router,
    public modalService : ModalService,
    public plataformService : PlataformService) {
    this.openSidenav = false;
    this.dataSource.data = [];
    this.formularioId = 0;
    this.titlePeriodo = "";
  }

  hasChild = (_: number, node: FoodNode) => !!node.children && node.children.length > 0;

  loadMenuLeft(cargaMenu: any, visibleMenu: any) {
    this.openSidenav = visibleMenu;
    let formularioId:Number = 0;
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      formularioId = Number(formularioParms);
      this.formularioId = formularioId;
      
    })
  }

  ngOnInit() {
    let formularioId:Number = 0;
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      if (formularioParms != null && formularioParms != "undefined") {
        this.openSidenav = true;
        formularioId = Number(formularioParms);
        this.formularioId = formularioId;
        this.cargarData(formularioId);
      }
    });
  }

  ngOnDestroy() {
    this._routerSub.unsubscribe();
  }

  formulario(){
    return this.formularioId;
  }

  cargarData(formularioId: Number) {
    let request = new GetModuleRequest();
    const authuser = this.monitoreoService.getSession();
    let cperfil = 0;
    if(authuser != null){
      cperfil = authuser.cperfil;
    }
    request.cperfil = cperfil;
    request.cformulario = formularioId;
    request.caplicativo = 1;
    this.plataformService.listMenu(request).subscribe(result => {
      const modules = this.homeAdapter.GetModules(result);
      this.dataSource.data = modules;
      this.treeControl.dataNodes = modules;
      this.treeControl.expandAll();
    })
  }
  FormGetMenu(url_form:string) {
    const self = this;
    this.router.navigate([url_form,this.formularioId],{relativeTo: self.route});
  }

  selectedForm(node : any) : boolean {
    let result : boolean = false;
    this.route.url.subscribe(url => {
      if(result == false)
        result = ("/" + url[0].path) == node.url
    });
    return result;
  }

  Home(){
    const self = this;
    this.router.navigate(['/plataform-view']);
  }

  getDatosUser() : string {
    let result : string = "";
    const currentUser = this.securityService.currentUserValue;
    if(currentUser != null) {
      result = currentUser.user == null || currentUser.user == "" ? "" : currentUser.user.toUpperCase();
    }
    return result;
  }

  datosGenerales() {
    this.modalService.showModalLoader(true);
    let row = new ItemDatosGeneralesViewModel();
    this.userService.UserDatos().subscribe(result => {
      this.modalService.showModalLoader(false);
      const dialogRef = this.dialog.open(DatosGeneralesModalComponent,{
        data: result
      });
    });
  }

  cambiarPassword() {
    this.modalService.showModalLoader(true);
    this.userService.UserDatos().subscribe(result => {
      this.modalService.showModalLoader(false);
      const dialogRef = this.dialog.open(CambioPasswordModalComponent,{
        data: result
      });
    });
  }

  Logout() {
    this.modalService.showModalLoader(true);
    this.securityService.logout();
  }
  getTrimestre(periodo : string) {
    this.titlePeriodo = periodo;
  }
  setTrimestre() : string {
    return this.titlePeriodo;
  }

}
