import { Injectable } from '@angular/core';
import { AuthenticateUserResponse } from 'src/app/agents/security/response/authenticateuser.response';
import { ItemComboViewModel } from 'src/app/modules/login/viewmodels/item-combo.viewmodel';
@Injectable()
export class UserAdapter {
    vieModelCombo(input: AuthenticateUserResponse): ItemComboViewModel[] {
        const listPerfil : ItemComboViewModel[] = [];
        input.perfiles.forEach(x=>{
            listPerfil.push({
                value:x.cperfil,
                label:x.perfil
            })
        })
        return listPerfil;
    }
}