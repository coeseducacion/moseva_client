import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ModalService } from 'src/app/services/modal/modal.service';

@Component({
  selector: 'app-metas-modal',
  templateUrl: './metas-modal.component.html',
  styleUrls: ['./metas-modal.component.css']
})
export class MetasModalComponent implements OnInit {
  newperiodo : Number;

  constructor(public dialogRef: MatDialogRef<MetasModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService,
    public modalService : ModalService,
    private metasService : MetasFisicasService) {
      this.newperiodo = 0;    
  }

  ngOnInit(): void {
  }

  saveNewPeriodo(event : any) {
    if(this.newperiodo === 0) {
      this.toastr.error("Necesita ingresar un periodo", 'Error');
      event.preventDefault();
    } else if(this.data.includes(Number(this.newperiodo))) {
      this.toastr.error("El periodo ya existe", 'Error');
      event.preventDefault();
    } else {
      this.modalService.showModalLoader(true);
      let request : any = {};
      request.opc = "I";
      request.cperiodo = 0;
      request.periodo = this.newperiodo;
      request.estado = 0;
      this.metasService.savePeriodo(request).subscribe(result => {
        if(result.mensaje === "OK") {
          this.dialogRef.close(true);
          this.toastr.success('Se guardo correctamente!', 'Exitoso');
        } else {
          this.toastr.error(result.mensaje, 'Error');
          this.dialogRef.close(false);
        }
        this.modalService.showModalLoader(false);
      }, error => {
        this.dialogRef.close(false);
        this.toastr.error(error, 'Error');
        this.modalService.showModalLoader(false);
      });
    }
    return true;
  }

}
