import { Pipe, PipeTransform, Injectable } from '@angular/core';

@Pipe({
    name: 'filterCotejo'
})
export class ListaCotejoPipe implements PipeTransform {
    transform(items: any[], preguntaId: number, listRespuestas: any[]): any[] {
        let arrayFinal : any[] = listRespuestas.filter(x=>x.cpregunta == preguntaId);        
        return arrayFinal;
    }
}