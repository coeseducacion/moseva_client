import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ParametroService } from 'src/app/services/parametro/parametro.service';

@Component({
  selector: 'app-ficha-modal',
  templateUrl: './ficha-modal.component.html',
  styleUrls: ['./ficha-modal.component.css']
})
export class FichaModalComponent implements OnInit {
  newperiodo : number = 0;
  codminedu : string;
  dtipo : string;
  listParametro : any = {};
  loading : boolean;

  constructor(private parametroService : ParametroService,
    public modalService : ModalService,
    private toastr: ToastrService) {
    this.newperiodo = 0;
    this.dtipo = "CONFIGB";
    this.codminedu = "";
    this.loading = true;
  }

  ngOnInit(): void {
    let parametro = new GetParametroRequest();
    let listParametro : any = {};
    parametro.parametros = "CONFIGB,";
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.loading = false;
      listParametro = result.find(x=>x.dtipo == "CONFIGB" && x.estado == 1);
      this.listParametro = listParametro;
      if(this.listParametro != undefined) {
        this.newperiodo = listParametro.descripcion;
        this.codminedu = listParametro.codminedu;
        this.dtipo = listParametro.dtipo;
      } else {
        this.listParametro = {
          "codigo" : 0,
          "dependencia" : 0
        }   
      }
    }, error => {
      this.loading = false;
    });
  }

  saveNewBase(){
    this.modalService.showModalLoader(true);
    let request : any = {};
    request.cparametro = this.listParametro.codigo;
    request.codminedu = this.codminedu;
    request.jerarquia = this.listParametro.dependencia;
    request.descripcion = this.newperiodo;
    request.dtipo = this.dtipo;
    this.parametroService.saveParametros(request).subscribe(result => {
      if(result.descripcion === "OK"){
        this.toastr.success('Se guardo correctamente!', 'Exitoso');                
      } else {
        this.toastr.error(result.descripcion, 'Error');
      }
      this.modalService.showModalLoader(false);
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }

}
