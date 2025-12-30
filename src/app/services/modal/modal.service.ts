import { Injectable, EventEmitter, Output } from '@angular/core';

@Injectable()
export class ModalService {
    _active: boolean;
    closeModals: boolean;

    constructor() {
        this._active = false;
        this.closeModals = false;
    }

    @Output() change: EventEmitter<boolean> = new EventEmitter();

    showModalLoader = (prop : boolean) => {
        this._active = prop;
        this.change.emit(this._active);
    }
    closeAllModal = (prop : boolean) => {
        this.closeModals = prop;
        this.change.emit(this.closeModals);
    }
}
