import { Pipe, PipeTransform, Injectable } from '@angular/core';
@Pipe({
    name: 'filterPreviewActa'
})
export class PreviewActaPipe implements PipeTransform {
    transform(items: any[], cacta_dispositivo: number): any[] {
        return items.filter(x=>x.cacta_dispositivo === cacta_dispositivo);
    }
}