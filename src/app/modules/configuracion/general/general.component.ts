import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-general',
  templateUrl: './general.component.html',
  styleUrls: ['./general.component.css']
})
export class GeneralComponent implements OnInit {
  cformulario:number;
  loading = true;

  constructor() {
    this.cformulario = 0;
  }

  ngOnInit(): void {
  }

}
