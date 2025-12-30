import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UserDateResponse } from 'src/app/agents/user/response/list_user.response';
import { ModalService } from 'src/app/services/modal/modal.service';
import { UserService } from 'src/app/services/user/user.service';
import { ConfirmacionComponent } from '../../territorio/modals/confirmacion/confirmacion.component';
import { AppConstants } from 'src/app/shared/app.constants';
import { ParametroService } from 'src/app/services/parametro/parametro.service';

@Component({
  selector: 'app-usuario',
  templateUrl: './usuario.component.html',
  styleUrls: ['./usuario.component.css']
})
export class UsuarioComponent implements OnInit {
  cformulario:number;
  loading = true;
  dataSource: MatTableDataSource<any>;
  displayedColumns: string[] = ["opcion","usuario","nombres","correo","perfil"];
  pageSize = 20;
  currentPage = 0;
  listPerfil : any;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;

  constructor(private route: ActivatedRoute,paginator: MatPaginator,
    private router: Router,
    private parametroService : ParametroService,
    private toastr: ToastrService,
    public user : UserService,
    public dialog: MatDialog,
    public modalService : ModalService) {
    this.cformulario = 0;
    this.listPerfil = [];
    this.dataSource = new MatTableDataSource<any>();
    this.dataSource.paginator = paginator;
    this.paginator = paginator;
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.cformulario = Number(formularioParms);
    });
    this.cargarData();
  }

  cargarData() {
    this.parametroService.listPerfil().subscribe(result => {
      this.listPerfil = result;
    });
    this.user.ListUser().subscribe(result => {
      this.loading = false;
      this.dataSource = new MatTableDataSource<any>(result);
    }, error => {
      this.loading = false;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  saveUser() {
    let request : any = {};
    this.user.SaveDatosGenerales(request).subscribe(result => {
      this.loading = false;
    });
  }

  validateUser(row : any) : boolean {
    let result : boolean = false;
    if(row.perfiles !== "") {
      let splitPerfil = row.perfiles.split(",");
      let filterPerfil = this.listPerfil.filter((x:any)=> splitPerfil.includes(x.cperfil.toString()));
      if(filterPerfil.findIndex((x:any)=>x.sperfil === AppConstants.RolesPlataform.Admin) != -1){
        result = true;
      }
    }
    return result;
  }

  newUsuario() {
    this.router.navigate(['./usuario/'+this.cformulario.toString()+'/usuario-mant/',0]);
  }

  editUsuario(row : any) {
    this.router.navigate(['./usuario/'+this.cformulario.toString()+'/usuario-mant/',row.cusuario]);
  }

  deleteUsuario(row : any) {
    let data : any = {};
    data.message = "¿Está seguro de eliminar al usuario " + row.user +"?";
    data.title = "REGISTRO USUARIO";
    const dialogRef = this.dialog.open(ConfirmacionComponent,{
      data: data
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        this.modalService.showModalLoader(true);
        let request = new UserDateResponse();
        request.cusuario = row.cusuario;
        request.mantenimiento = "E";
        this.user.SaveDatosGenerales(request).subscribe(result => {
          if(result.mensaje === "OK") {
            this.toastr.success("Se eliminó el usuario", 'Exitoso');
            this.cargarData();
          } else {
            this.toastr.error("Error al guardar:" + result.mensaje , 'Error');
          }        
          this.modalService.showModalLoader(false);
        }, error =>{
          this.modalService.showModalLoader(false);
        });
      }
    });
  }

}
