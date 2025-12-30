import { Component, Inject, OnInit } from '@angular/core';
import { FichaLlenadoModalComponent } from '../ejecucion/ficha-llenado-modal/ficha-llenado-modal.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-generic-confirm',
  templateUrl: './generic-confirm.component.html',
  styleUrls: ['./generic-confirm.component.css']
})
export class GenericConfirmComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<FichaLlenadoModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any) {

    }

  ngOnInit(): void {
  }

}
