import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { ListAlternativasFichaResponse } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-llenado/response/list-alternativas-ficha.response';

@Pipe({
    name: 'filterSingle'
})
export class MonitoreoSingleFilterPipe implements PipeTransform {
    transform(items: string, value : string, alternativas: ListAlternativasFichaResponse[], pregGeneral: any[], alterGeneral: any[], cpregunta : number ): any[] {
        let i : number = -1;
        let colspan : number = 0;
        let array : any = [];
        let arrayFinal : any = [];
        let arrayJson : any = {};
        let pregAfiliadas : any = [] ;
        if (!items || items.length == 0) return array;
        if (!value || value.length == 0) return array;
        array = items.split(value);
        if(array.length === 1 && items !== "") {
            colspan = 7;
            arrayJson = {
                'colspan' : colspan,
                'descripcion': items
            }
            arrayFinal.push(arrayJson);
        } else {
            array.forEach((element:any) => {
                colspan = 1;
                if(alternativas != null) {
                    colspan = i == -1 ? 2 : alternativas[i].cdistrito;
                } else {
                    pregAfiliadas = pregGeneral.filter(x=>x.cdepartamento === cpregunta);
                    if(pregAfiliadas.length !== 0){
                        let cfichacabecera : number = pregAfiliadas[0].cfichacabecera;
                        let alternativas = alterGeneral.filter(x=>x.cfichacabecera == cfichacabecera);
                        colspan = i === -1 ? 2 : alternativas[i].cdistrito;
                    }
                }
                arrayJson = {
                    'colspan' : colspan,
                    'descripcion': element
                }
                arrayFinal.push(arrayJson);
                i++;
            });
        }
        return arrayFinal;
    }
}