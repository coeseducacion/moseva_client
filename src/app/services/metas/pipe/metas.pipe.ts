import { Pipe, PipeTransform, Injectable } from '@angular/core';
@Pipe({
    name: 'filterDistinct'
})
export class DistinctFilterPipe implements PipeTransform {
    transform(items: any[]): any[] {
        let arrayFinal : any = [];
        let peligrotemp : string = "";
        let tipotemp : string = "";
        const unique = [...new Set(items.map(item => item.tipo))];
        return unique;
    }
}