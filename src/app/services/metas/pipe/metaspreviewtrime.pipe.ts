import { Pipe, PipeTransform, Injectable } from '@angular/core';
@Pipe({
    name: 'filterPreviewTrimestre'
})
export class PreviewTrimestrePipe implements PipeTransform {
    transform(items: any[], filenow: any): any[] {
        if(items.length > 0) {
            items = items.filter((x : any) => x.actividadid == filenow.actividadid && x.metasid == filenow.metasid);
        }
        return items;
    }
}