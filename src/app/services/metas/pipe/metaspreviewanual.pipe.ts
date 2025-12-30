import { Pipe, PipeTransform, Injectable } from '@angular/core';
@Pipe({
    name: 'filterPreviewAnual'
})
export class PreviewAnualPipe implements PipeTransform {
    transform(items: any[], filenow: any): any[] {
        if(items.length > 0) {
            items = items.filter((x : any) => x.actividadid == filenow.actividadid && x.metasid == filenow.metasid);
        }
        const sum = items.reduce((acc, o) => acc + parseInt(o.ejecutado), 0);
        let array = [];
        array.push({
            sumanual: sum
        });
        return array;
    }
}