import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
export interface ConfirmSaveDialogData {
  title: string;
  message: string;
}

@Component({
  selector: 'app-confirm-ficha',
  templateUrl: './confirm-ficha.component.html',
  styleUrls: ['./confirm-ficha.component.css']
})
export class ConfirmFichaComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<ConfirmFichaComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmSaveDialogData,) { }

  ngOnInit(): void {
  }

   onCancel(): void {
    this.dialogRef.close('cancel'); // El usuario cancela la navegación
  }

  onDiscard(): void {
    this.dialogRef.close('discard'); // Continuar sin guardar
  }

  onSave(): void {
    this.dialogRef.close('save'); // Guardar y continuar
  }

}
