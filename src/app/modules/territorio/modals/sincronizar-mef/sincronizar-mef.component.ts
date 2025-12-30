import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ItemSelectAnioViewModel } from '../../viewmodels/item-select-anio.viewmodel';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { FormControl, FormGroup } from '@angular/forms';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ToastrService } from 'ngx-toastr';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-sincronizar-mef',
  templateUrl: './sincronizar-mef.component.html',
  styleUrls: ['./sincronizar-mef.component.css']
})
export class SincronizarMefComponent implements OnInit {
  selectedAnioSync : number;
  selectedTipo : string;
  periodos : any;
  firstFormGroup : any;

  constructor(public dialogRef: MatDialogRef<SincronizarMefComponent>,
    @Inject(MAT_DIALOG_DATA) public anios: any,
    public modalService : ModalService,
    private toastr: ToastrService,
    private metasFisicasService : MetasFisicasService) {
    this.selectedAnioSync = 0;
    this.selectedTipo = "";
  }

  ngOnInit(): void {
    this.firstFormGroup = new FormGroup({});
  }

  cargarTrimestre(periodo : number) {
    this.modalService.showModalLoader(true);
    this.metasFisicasService.listPeriodoTrimestral(periodo).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.length > 0) {
        this.formGroup(result);
        this.periodos = result;
      }
    });
  }

  formGroup(result : any) {
    let group : any ={};
    result.forEach((res:any) =>{
      group[res.descripcion.toString()]=new FormControl({value:res.estado === 1,disabled:false});
    });
    this.firstFormGroup = new FormGroup(group);
  }

  saveSync(){
    this.modalService.showModalLoader(true);
    let arrayValor : any = [];
    Object.entries(this.firstFormGroup.value).forEach(val => {
      if(val[1]) {
        arrayValor.push({
          respuesta : val[0]
        });
      }
    });
    let request : any = {
      anio: this.selectedAnioSync,
      tipo_gasto: this.selectedTipo,
      flag_sql: true,
      arrayrpta : arrayValor
    }
    this.metasFisicasService.saveSyncMef(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.mensaje == "OK") {
        this.toastr.success('Se sincronizo correctamente!', 'Exitoso');
      } else {
        this.toastr.info(result.mensaje, 'Error');
      }
    }, (error)=> {
      this.modalService.showModalLoader(false);
    });
  }

  ExportFormacion() {
    this.modalService.showModalLoader(true);
    let request : any = {
      anio: this.selectedAnioSync,
      tipo_gasto: this.selectedTipo,
      flag_sql: true,
      arrayrpta : []
    }
    this.metasFisicasService.exportMef(request).subscribe((blob:Blob) => {
      this.modalService.showModalLoader(false);
      saveAs(blob,"ConsultaAmigable");
    });
  }

}
