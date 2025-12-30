import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SeguridadService } from 'src/app/services/seguridad/seguridad.service';
import { AppConstants } from 'src/app/shared/app.constants';

@Component({
  selector: 'app-dispositivo-comment-modal',
  templateUrl: './dispositivo-comment-modal.component.html',
  styleUrls: ['./dispositivo-comment-modal.component.css']
})
export class DispositivoCommentModalComponent implements OnInit {
  dataSource : any;
  loading : boolean = true;

  constructor(public dialogRef: MatDialogRef<DispositivoCommentModalComponent>,
    private dispositivosService: SeguridadService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.dataSource = this.data;
  }

  validatePerfil(row : any) : boolean {
    return row.sperfil === AppConstants.RolesPlataform.CoorLocal;
  }

}
