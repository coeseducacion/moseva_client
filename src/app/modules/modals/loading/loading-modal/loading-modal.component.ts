import { Component, OnInit } from '@angular/core';
import { ModalService } from 'src/app/services/modal/modal.service';

@Component({
  selector: 'app-loading-modal',
  templateUrl: './loading-modal.component.html',
  styleUrls: ['./loading-modal.component.css']
})
export class LoadingModalComponent implements OnInit {
  loading: boolean;

  constructor(private modalService : ModalService) {
    this.loading = this.modalService._active;
   }

  ngOnInit(): void {
    this.modalService.change.subscribe(_active => {
      this.loading = _active;
    });
  }
  openModalHandler = () => this.loading = true;

  showModalHandler = (prop: boolean) => console.log(prop);
}
