import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { SeguridadService } from 'src/app/services/seguridad/seguridad.service';

@Component({
  selector: 'app-detail-acta-dispositivo',
  templateUrl: './detail-acta-dispositivo.component.html',
  styleUrls: ['./detail-acta-dispositivo.component.css']
})
export class DetailActaDispositivoComponent implements OnInit {
  loading : boolean = true;
  dataSource: MatTableDataSource<any>;
  displayedColumns: string[] = [
    'nro',
    'dispositivo', 
    'unidad_medida',
    'cantidad'];
  arrayDetalleActa : any = [];
  firstFormGroup : any;

  constructor(public dialogRef: MatDialogRef<DetailActaDispositivoComponent>,
    private dispositivosService: SeguridadService,
    private parametroService : ParametroService,
    @Inject(MAT_DIALOG_DATA) public data: any) {
      this.dataSource = new MatTableDataSource<any>();
    }

  ngOnInit(): void {
    this.dispositivosService.listDetalleActa(this.data.cacta_dispositivo).subscribe(result => {
      this.arrayDetalleActa = result;
      this.cargarData();
    }, error => {
      this.loading = false;
    });
  }

  cargarData() {
    this.parametroService.listDispositivos().subscribe(result => {
      this.loading = false;
      this.dataSource = new MatTableDataSource<any>(result);
      this.formGroupDocument(result);
    }, error => {
      this.loading = false;
    });
  }

  formGroupDocument(result : any) {
    let group : any ={};
    result.forEach((element : any) => {
      let findDetalle = this.arrayDetalleActa.find((x : any) => x.cdispositivo == element.cdipositivo);
      if(findDetalle == undefined)
        group[element.cdipositivo] = new FormControl({value:0,disabled: true});
      else
        group[element.cdipositivo] = new FormControl({value:findDetalle.cantidad,disabled: true});
    });
    this.firstFormGroup = new FormGroup(group);
  }

}
