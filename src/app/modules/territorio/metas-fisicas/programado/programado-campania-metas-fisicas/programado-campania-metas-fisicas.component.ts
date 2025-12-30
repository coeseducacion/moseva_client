import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Location } from '@angular/common';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ModalService } from 'src/app/services/modal/modal.service';

@Component({
  selector: 'app-programado-campania-metas-fisicas',
  templateUrl: './programado-campania-metas-fisicas.component.html',
  styleUrls: ['./programado-campania-metas-fisicas.component.css']
})
export class ProgramadoCampaniaMetasFisicasComponent implements OnInit {
  cmap : number;
  formularioId: Number;
  loading : boolean;
  campaniasFormGroup: FormGroup;
  progCampania : number;
  flag_activo : boolean;

  constructor(private fb: FormBuilder,
    private route: ActivatedRoute,
    private metasFisicasService : MetasFisicasService,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private toastr: ToastrService,
    public modalService : ModalService,
    private router: Router,
    private location: Location) {
      this.cmap = 0;
      this.formularioId = 0;
      this.loading = true;
      this.progCampania = 0;
      this.flag_activo = true;
      this.campaniasFormGroup = this.fb.group({});
     }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['cmap']);
      this.cmap = Number(formularioParms);
    });
    // Obtener el valor del estado de la navegación
    const state = history.state;
    this.flag_activo = state?.valor === 1;

    this.campaniasFormGroup = this.fb.group({
      campania : [{value:'',disabled: !this.flag_activo}, [Validators.required,Validators.pattern("^[0-9]*$")]],
    });

    this.formularioId = this.homeViewComponentComponent.formulario();
    this.loading = false;
    this.metasFisicasService.getCampaniaAnual(this.cmap).subscribe(result=> {
      this.progCampania = result;
    });
  }
  SaveRespuestas() {
    let request : any = {
      metaavanceid : this.cmap,
      cantidad : this.progCampania
    }
    this.metasFisicasService.saveCampania(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      this.toastr.success('Se guardo correctamente!', 'Exitoso');
    });
  }
  backForm() {
    this.location.back();
  }
}
