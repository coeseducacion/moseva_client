import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-ficha-llenado-modal',
  templateUrl: './ficha-llenado-modal.component.html',
  styleUrls: ['./ficha-llenado-modal.component.css']
})
export class FichaLlenadoModalComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<FichaLlenadoModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any) { }

  ngOnInit(): void {
  }

}
