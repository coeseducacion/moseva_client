import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { Location } from '@angular/common';
import { FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import {map, startWith} from 'rxjs/operators';
import {AsyncPipe} from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { MetasFisicasKitsComponent } from '../../../modals/metas-fisicas-kits/metas-fisicas-kits.component';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ItemLocalesPriorizadosViewModel } from '../../../viewmodels/item-locales-priorizados.viewmodel';
import { ItemTableDispositivosViewmodel } from '../../../viewmodels/item-table-dispositivos.viewmodel';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ConfirmacionComponent } from '../../../modals/confirmacion/confirmacion.component';

@Component({
  selector: 'app-ejecutado-seguridad-metas-fisicas',
  templateUrl: './ejecutado-seguridad-metas-fisicas.component.html',
  styleUrls: ['./ejecutado-seguridad-metas-fisicas.component.css']
})
export class EjecutadoSeguridadMetasFisicasComponent implements OnInit {
  cmap : number;
  dreid : number;
  metasid : number;
  formularioId: Number;
  loading : boolean;
  myControl = new FormControl('');
  listPriorizados : ItemLocalesPriorizadosViewModel[] = [];
  filteredOptions: Observable<ItemLocalesPriorizadosViewModel[]>;
  listDispositivos : ItemTableDispositivosViewmodel[] = [];

  constructor(private route: ActivatedRoute,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private toastr: ToastrService,
    private router: Router,
    public modalService : ModalService,
    private metasFisicasService : MetasFisicasService,
    public dialog: MatDialog,
    private location: Location) {
    this.cmap = 0;
    this.dreid = 0;
    this.metasid = 0;
    this.formularioId = 0;
    this.loading = true;
    this.filteredOptions = this.myControl.valueChanges.pipe(
      startWith(''),
      map(state => (state ? this._filter(state) : this.listPriorizados.slice())),
    );
   }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['cmap']);
      if(formularioParms.split("_").length>1){
        this.metasid = Number(formularioParms.split("_")[0]);
        this.cmap = Number(formularioParms.split("_")[1]);
        this.dreid = formularioParms.split("_")[2] == undefined ? 0 : Number(formularioParms.split("_")[2]);
      }
    });
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.cargarData()
  }
  cargarData() {
    this.metasFisicasService.getLocalesPriorizados(this.cmap, this.dreid).subscribe(result => {
      this.listPriorizados = result;
      this.loading = false;
      this.filteredOptions = this.myControl.valueChanges.pipe(
        startWith(''),
        map(state => (state ? this._filter(state) : this.listPriorizados.slice())),
      );
    });
    this.metasFisicasService.getDispositivos(this.cmap).subscribe(result => {
      this.listDispositivos = result;
    });
  }

  private _filter(value: string): ItemLocalesPriorizadosViewModel[] {
    const filterValue = value.toLowerCase();
    return this.listPriorizados.filter(option => (option.codlocal + ' - ' + option.nombreie).toLowerCase().includes(filterValue));
  }

  addLocal() {
    this.modalService.showModalLoader(true);
    let split_value = this.myControl.value.split("-");
    if(split_value.length < 2) {
      this.toastr.info("Necesita seleccionar una institución de la lista", 'Error');
      this.modalService.showModalLoader(false);
      return;
    }
    const codlocal = split_value[0].trim();
    let filterLocal : ItemLocalesPriorizadosViewModel[] = []
    filterLocal = this.listPriorizados.filter(option => option.codlocal.includes(codlocal));
    if(filterLocal.length > 0) {
      let request : any = {
        institucionid : filterLocal[0].institucionid,
        metasperiodioid : this.cmap
      }
      this.metasFisicasService.saveDispositivo(request).subscribe(result => {
        this.modalService.showModalLoader(false);
        if(result.codigo === 1) {
          this.toastr.success('Se agrego exitosamente!', 'Exitoso');
          this.cargarData();
          this.myControl.setValue("");
        } else {
          this.toastr.info(result.mensaje, 'Error');
        }
      });
    }
  }

  dispositivoDetail(dispositivo : any) {
    const dialogRef = this.dialog.open(MetasFisicasKitsComponent,{
      data: dispositivo
    });
  }

  backForm() {
    this.location.back();
  }

}
