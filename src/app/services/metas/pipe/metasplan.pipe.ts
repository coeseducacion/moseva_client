import { Pipe, PipeTransform, Injectable } from '@angular/core';
@Pipe({
    name: 'filterMetasPlan'
})
export class MetasPlaFilterPipe implements PipeTransform {
    transform(items: any[], tipo : string): any[] {
        return items.filter(x=>x.tipo == tipo);
    }
}