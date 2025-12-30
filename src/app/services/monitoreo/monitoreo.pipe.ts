import { Pipe, PipeTransform, Injectable } from '@angular/core';

@Pipe({
    name: 'myfilter'
})
export class MonitoreoFilterPipe implements PipeTransform {
    transform(items: any[], field : string, value : string): any[] {
        if (!items) return [];
        if (!value || value.length == 0) return items;
        let array : any = [];
        array = items.filter(it => 
            it[field] === value);
        return array;
    }
}