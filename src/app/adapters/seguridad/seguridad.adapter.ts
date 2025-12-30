import { Injectable } from "@angular/core";
import { MatTableDataSource } from "@angular/material/table";

@Injectable()
export class SeguridadAdapter {
    constructor(){}
    GetInstitucionesAprobados(result : any) : any {
        let resultData: MatTableDataSource<any>;
        const self = this;
        const viewmodel :any = [];
        let contador = 1;
        result.forEach((x:any) => {
            viewmodel.push({
                numero: contador,
                estado: x.estado,
                codlocal:x.codigo_local,
                codmodular: x.codigo_modular,
                nombreie:x.nombre_ie,
                dre:x.dre,
                ugel:x.ugel,
                cpriorizacion: x.cpriorizacion,
                cacta_dispositivo: x.cacta_dispositivo,
                url_archivo: x.url_archivo,
                archivo: x.nombre_archivo,
                dni_director : x.dni_director,
                director : x.director,
                estado_archivo : x.estado_archivo,
                cambio_estado : x.cambio_estado,
                url_archivo_foto : x.url_archivo_foto,
                archivo_foto : x.nombre_archivo_foto,
                cplano : x.cplano,
                codigo_acta : x.codigo_acta,
                departamento : x.departamento,
                provincia : x.provincia,
                distrito : x.distrito,
                tiene_dispo : x.tiene_dispo,
                tiene_plano : x.tiene_plano,
                url_plano : x.url_plano,
                cambio_estado_plano : x.cambio_estado_plano,
                estado_plano : x.estado_plano,
                estado_archivo_plano : x.estado_archivo_plano,
                mes_ejecucion : x.mes_ejecucion,
                flag_subido : x.flag_subido,
                secuencia_permitido : x.secuencia_permitido,
            });
            contador++;
        });
        resultData = new MatTableDataSource<any>(viewmodel);
        return resultData;
    }
    GetInstituciones(result : any) : any {
        let resultData: MatTableDataSource<any>;
        const self = this;
        const viewmodel :any = [];
        let contador = 1;
        result.forEach((x:any) => {
            viewmodel.push({
                numero: contador,
                estado: x.estado,
                codlocal:x.codigo_local,
                codmodular: x.codigo_modular,
                nombreie:x.nombre_ie,
                dre:x.dre,
                ugel:x.ugel,
                cpriorizacion: x.cpriorizacion,
                cacta_dispositivo: x.cacta_dispositivo,
                url_archivo: x.url_archivo,
                archivo: x.nombre_archivo,
                dni_director : x.dni_director,
                director : x.director,
                estado_archivo : x.estado_archivo,
                cambio_estado : x.cambio_estado,
                url_archivo_foto : x.url_archivo_foto,
                archivo_foto : x.nombre_archivo_foto,
                cplano : x.cplano,
                codigo_acta : x.codigo_acta,
                departamento : x.departamento,
                provincia : x.provincia,
                distrito : x.distrito,
                tiene_dispo : x.tiene_dispo,
                tiene_plano : x.tiene_plano,
                url_plano : x.url_plano,
                cambio_estado_plano : x.cambio_estado_plano,
                estado_plano : x.estado_plano,
                estado_archivo_plano : x.estado_archivo_plano,
            });
            contador++;
        });
        resultData = new MatTableDataSource<any>(viewmodel);
        return resultData;
    }
    GetInstitucionesPlano(result : any) : any {
        let resultData: MatTableDataSource<any>;
        const self = this;
        const viewmodel :any = [];
        let contador = 1;
        result.forEach((x:any) => {
            viewmodel.push({
                numero: contador,
                estado: x.estado,
                codlocal:x.codigo_local,
                codmodular: x.codigo_modular,
                nombreie:x.nombre_ie,
                dre:x.dre,
                ugel:x.ugel,
                cpriorizacion: x.cpriorizacion,
                cacta_dispositivo: x.cacta_dispositivo,
                url_archivo: x.url_archivo,
                archivo: x.nombre_archivo,
                dni_director : x.dni_director,
                director : x.director,
                estado_archivo : x.estado_archivo,
                cambio_estado : x.cambio_estado,
                cplano : x.cplano,
                codigo_acta : x.codigo_acta,
                departamento : x.departamento,
                provincia : x.provincia,
                distrito : x.distrito,
                tiene_dispo : x.tiene_dispo,
                tiene_plano : x.tiene_plano,
                url_plano : x.url_plano,
            });
            contador++;
        });
        resultData = new MatTableDataSource<any>(viewmodel);
        return resultData;
    }
}