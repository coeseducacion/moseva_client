import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HomeViewComponentComponent } from '../../home/home-view-component/home-view-component.component';
import { Location } from '@angular/common';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { DateAdapter, MAT_DATE_FORMATS, NativeDateAdapter } from '@angular/material/core';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ToastrService } from 'ngx-toastr';
import * as moment from 'moment';

@Component({
  selector: 'app-ficha-mant',
  templateUrl: './ficha-mant.component.html',
  styleUrls: ['./ficha-mant.component.css']
})
export class FichaMantComponent implements OnInit {
  fichaId : Number;
  cformulario : Number;
  loading : boolean = true;
  firstFormGroup : FormGroup;
  listPerfil : any;

  constructor(private router: Router,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    public modalService : ModalService,
    private location: Location,
    private toastr: ToastrService,
    private parametroService : ParametroService,
    private monitoreoService : MonitoreoService,
    private homeViewComponentComponent : HomeViewComponentComponent
  ) {
    this.fichaId = 0;
    this.cformulario = 0;
    this.listPerfil = [];
    this.firstFormGroup = this.fb.group({
      cficha: [0],
      titulo: [''],
      fifes: [''],
      periodo: [''],
      fffes: [''],
      fiprio:[''],
      ffprio:[''],
      estado:[''],
      opc:[''],
      cperfil:[''],
    });
  }

  ngOnInit(): void {
    this.cformulario = this.homeViewComponentComponent.formulario();
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['fichaId']);
      this.fichaId = Number(formularioParms);
    });
    this.cargarData();
  }

  cargarData() {
    let fichaId = this.fichaId;
    this.monitoreoService.listFichasbyId(fichaId).subscribe(result => {
      if(result.code === 200) {
        this.getGroupFicha(result.result);
      }
      this.loading = false;
    }, error => {
      this.loading = false;
    });
    this.parametroService.listPerfil().subscribe(result => {
      this.listPerfil = result;
    });
  }

  getGroupFicha(result : any) {
    this.firstFormGroup.controls['cficha'].setValue(this.fichaId);
    this.firstFormGroup.controls['titulo'].setValue(result.titulo);
    this.firstFormGroup.controls['periodo'].setValue(result.periodo);
    this.firstFormGroup.controls['fifes'].setValue(result.finicio);
    this.firstFormGroup.controls['fffes'].setValue(result.ffin);
    this.firstFormGroup.controls['fiprio'].setValue(result.finicio_priorizacion);
    this.firstFormGroup.controls['ffprio'].setValue(result.ffin_priorizacion);
    this.firstFormGroup.controls['estado'].setValue(result.estado == 1 ? true : false);
    this.firstFormGroup.controls['cperfil'].setValue(result.cperfil);
    this.firstFormGroup.controls['opc'].setValue(this.fichaId === 0 ? "I" : "U");
  }

  SaveFichaMant() {
    this.formatForm();
    this.modalService.showModalLoader(true);
    this.firstFormGroup.controls['estado'].setValue(this.firstFormGroup.get('estado')?.value == true ? 1 : 0);
    let request : any = this.firstFormGroup.value;
    this.monitoreoService.mantFicha(request).subscribe(result => {
      if(result.code === 200) {
        if(result.result.mensaje === "OK") {
          if(this.fichaId === 0) {
            this.backForm();
          } else {
            this.cargarData();
          }          
          this.toastr.success('Se guardo correctamente!', 'Exitoso');
        } else {
          this.toastr.error(result.result.mensaje, 'Error');
        }
      }
      this.modalService.showModalLoader(false);
    }, error => {
      this.modalService.showModalLoader(false);
      this.toastr.error(error, 'Error');
    });
  }

  formatForm() {
    this.firstFormGroup.controls['estado'].setValue(this.firstFormGroup.controls['estado'].value === true ? 1 : 0);
  }

  backForm(){
    this.location.back();
  }

}
