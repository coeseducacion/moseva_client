import { Component, OnInit, Inject} from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-lista-institucion-modal',
  templateUrl: './lista-institucion-modal.component.html',
  styleUrls: ['./lista-institucion-modal.component.css']
})
export class ListaInstitucionModalComponent implements OnInit {
  result : any = {
    isSend: true,
    correo: this.data
  };
  correo_director : string = "";

  constructor(public dialogRef: MatDialogRef<ListaInstitucionModalComponent>,
    private toastr: ToastrService,
    @Inject(MAT_DIALOG_DATA) public data: string) {
      this.correo_director = this.data;
    }

  ngOnInit(): void {
  }
  sendEncuesta(isSend : boolean) {
    if(this.result.correo.length != 0 && !this.isEmptyOrWhitespace(this.result.correo)) {
      this.result.isSend = isSend;
      this.dialogRef.close(this.result);
    }
    else {
      this.result.correo = this.data;
      this.toastr.info("No se puede dejar vacío el correo", 'Información');    
    }
      
  }
  isEmptyOrWhitespace(value: string): boolean {
    return !value || !value.trim();
  }

}
