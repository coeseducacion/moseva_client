import { Injectable } from '@angular/core';

interface FoodNode {
    name: string;
    children?: FoodNode[];
    icono:string;
    url:string;
  }

@Injectable()
export class HomeAdapter {
    constructor(){}
    GetModules(result : any[]) : any {
        const viewmodel:FoodNode[]= [];
        result.filter(x=>x.padre == 0).forEach(e => {
            let children:FoodNode[] = [];
            let filter = result.filter(y=>y.padre == e.cmodulo);
            if ( filter != null) {
                filter.forEach(y=> {
                    children.push({
                        'name': y.modulo,
                        'icono':y.icono,
                        'url':y.url,
                    });
                });
            }
            let parent = {
                'name': e.modulo,
                'children': children,
                'icono': e.icono,
                'url':e.url,
            };
            viewmodel.push(parent);
        });
        return viewmodel;
    }
}