import { Injectable } from '@angular/core';
import { ListModulesResponse } from 'src/app/agents/plataform/response/list_module.response';

@Injectable()
export class PlataformAdapter {
    constructor(){}
    GetModules(result : ListModulesResponse) : ListModulesResponse {
        const self = this;
        const viewmodel = new ListModulesResponse();
        result.rows.forEach(e => {
          viewmodel.rows.push(e);
        });
        return viewmodel;
    }
}