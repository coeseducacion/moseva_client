import { Injectable } from '@angular/core';
import { ItemTableViewModel } from 'src/app/modules/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/viewmodels/item-table.viewmodel';
import { MatTableDataSource } from '@angular/material/table';
import { Observable } from 'rxjs';
import { ListInstitucionResponse } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-institucion/response/list_institucion.response';
import { ListInstitucionResult } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-institucion/result/list_institucion.result';
import { ItemTableActasViewModel } from 'src/app/modules/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/viewmodels/item-table-actas.viewmodel';
import { ListInstitucionPlanMultResponse } from 'src/app/agents/monitoreo/plan_multisectorial/actas/response/get_institucion_plan_mult.response';
import { ItemTableDistribucionViewModel } from 'src/app/modules/monitoreo/plan_multisectorial/mantenimiento/viewmodels/item-table-distribucion.viewmodel';
import { ItemTablePrioViewModel } from 'src/app/modules/monitoreo/priorizacion/viewmodels/item-table-prio.viewmodel';
import { GetDocumentosListResponse } from 'src/app/agents/monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/documentacion/response/get_documentos_list.response';


@Injectable()
export class MonitoreoAdapter {
    constructor(){}
    GetInstituciones(request : ListInstitucionResponse) : MatTableDataSource<ItemTableViewModel> {
        let resultData: MatTableDataSource<ItemTableViewModel>;
        const viewmodel: ItemTableViewModel[] = [];
        let contador = 1;
        request.result.forEach(x => {
            viewmodel.push({
                numero: contador,
                estado: x.estado,
                codlocal:x.codlocal,
                codmodular: x.codmodular,
                nombre:x.nombre,
                direccion: x.direccion,
                departamento: x.departamento,
                provincia:x.provincia,
                distrito: x.distrito,
                centro_poblado: x.centro_poblado,
                cfichacabecera: x.cfichacabecera,
                cficha: x.cficha,
                dni_director : x.dni_director,
                director : x.director,
                dre : x.dre,
                ugel : x.ugel
            });
            contador++;
        });
        resultData = new MatTableDataSource<ItemTableViewModel>(viewmodel);
        return resultData;
    }
    GetInstitucionesPM(request : ListInstitucionPlanMultResponse, anio : any) : MatTableDataSource<ItemTableActasViewModel> {
        let resultData: MatTableDataSource<ItemTableActasViewModel>;
        const viewmodel: ItemTableActasViewModel[] = [];
        let contador = 1;
        request.result.forEach(x => {
            viewmodel.push({
                cplan : x.cplan,
                cdetalle : x.cdetalle,
                descripcion : x.descripcion,
                periodo_inicio : x.periodo_inicio,
                periodo_fin : x.periodo_fin,
                codlocal : x.codlocal,
                cmodulo : x.cmodulo,
                nombreie : x.nombreie,
                observacion : x.observacion,
                url_archivo : x.url_archivo,
                nombre_archivo : x.nombre_archivo,
                estado_archivo : x.estado_archivo,
                cantidad_kits : x.cantidad_kits,
                focalizado : x.focalizado,
                fecha_registro : x.fecha_registro,
                fecha_estimada : x.fecha_estimada,
                fecha_recepcion : x.fecha_recepcion,
                director : x.director,
                dre : x.dre,
                ugel : x.ugel,
                provincia : x.provincia,
                distrito : x.distrito,
                centro_poblado : x.centro_poblado,
                codccpp : x.codccpp,
                nivel : x.nivel,
                estado_cambio : x.estado_cambio,
                cperfil : x.cperfil,
                usokit : x.usokit,
                aniouso : x.aniouso,
                descip_opc_no : x.descip_opc_no,
                opc_no_uso : x.opc_no_uso,
                fecha_salida_ugel : x.fecha_salida_ugel,
                fecha_recepcion_ie : x.fecha_recepcion_ie,
                fecha_salida_ugels : x.fecha_salida_ugels,
                fecha_recepcions : x.fecha_recepcions,
                correo: x.correo,
                celular : x.celular,
                tipokit : x.tipokit,
                estado: x.estado,
                mantenimiento : "",
                anio : anio,
            });
            contador++;
        });
        resultData = new MatTableDataSource<ItemTableActasViewModel>(viewmodel);
        return resultData;
    }
    GetAsignacionKits(request : ListInstitucionPlanMultResponse) : MatTableDataSource<ItemTableDistribucionViewModel> {
        let resultData: MatTableDataSource<ItemTableDistribucionViewModel>;
        const viewmodel: ItemTableDistribucionViewModel[] = [];
        request.result.forEach(x => {
            viewmodel.push({
                numero: x.numero,
                dre: x.dre,
                ugel:x.ugel,
                cmodulo:x.cmodulo,
                nombreie: x.nombreie,
                cplan : x.cplan,
                cdetalle : x.cdetalle,
                descripcion : x.descripcion,
                periodo_inicio : x.periodo_inicio,
                periodo_fin : x.periodo_fin,
                codlocal : x.codlocal,
                observacion : x.observacion,
                url_archivo : x.url_archivo,
                nombre_archivo : x.nombre_archivo,
                estado_archivo : x.estado_archivo,
                cantidad_kits : x.cantidad_kits,
                focalizado : x.focalizado,
                fecha_registro : x.fecha_registro,
                fecha_estimada : x.fecha_estimada,
                fecha_recepcion : x.fecha_recepcion,
                director : x.director,
                provincia : x.provincia,
                distrito : x.distrito,
                centro_poblado : x.centro_poblado,
                codccpp : x.codccpp,
                nivel : x.nivel,
                estado_cambio : x.estado_cambio,
                cperfil : x.cperfil,
                usokit : x.usokit,
                aniouso : x.aniouso,
                descip_opc_no : x.descip_opc_no,
                opc_no_uso : x.opc_no_uso,
                fecha_salida_ugel : x.fecha_salida_ugel,
                fecha_recepcion_ie : x.fecha_recepcion_ie,
                fecha_salida_ugels : x.fecha_salida_ugels,
                fecha_recepcions : x.fecha_recepcions,
                correo: x.correo,
                celular : x.celular,
                tipokit : x.tipokit,
                estado: x.estado,
                mantenimiento: ""
            });
        });
        resultData = new MatTableDataSource<ItemTableDistribucionViewModel>(viewmodel);
        return resultData;
    }

    GetPriorizadasGeneral(request : any) : any {
        let result : any;
        let resultData: MatTableDataSource<any>;
        const viewmodel: any[] = [];
        let contador = 1;
        let codgroup_ant = 0;
        let codlocal_ant = "";
        let count = 0;
        let codcaract_group : any = [];
        request.forEach((x:any) => {
            let codgroup = request.filter((f:any)=>f.cod_local === x.cod_local && f.caract == x.caract).length > 1 ? 1 : 0;
            if(codgroup === 1 && codcaract_group.filter((f:any) => f.codlocal == x.cod_local && f.caract == x.caract).length === 0) {
                codcaract_group.push({"codlocal": x.cod_local, "caract": x.caract});
                count = 1;
            }
            viewmodel.push({
                cinstitucion: x.cinstitucion,
                numero: contador,
                codmodulo:x.cod_modulo,
                codlocal:x.cod_local,
                nombreie: x.cen_edu,
                nivel_riesgo_mm: x.nivel_riesgo_mm,
                nivel_riesgo_inun: x.nivel_riesgo_inun,
                nivel_riesgo_inun_fen: x.nivel_riesgo_inun_fen,
                nivel_riesgo_heladas: x.nivel_riesgo_heladas,
                nivel_riesgo_friaje: x.nivel_riesgo_friaje,
                nivel_resiliencia_ll: x.nivel_resiliencia_ll,
                nivel_resiliencia_hf: x.nivel_resiliencia_hf,
                nivel_vulnerabilidad_ll: x.nivel_vulnerabilidad_ll,
                nivel_vulnerabilidad_hf: x.nivel_vulnerabilidad_hf,
                tiene_albergue: x.tiene_albergue,
                tiene_acceso_agua: x.tiene_acceso_agua,
                tiene_acceso_alcantarillado: x.tiene_acceso_alcantarillado,
                tiene_acceso_electricidad: x.tiene_acceso_electricidad,
                tiene_internet: x.tiene_internet,
                tipo_local: x.tipo_local,
                categoria_local: x.categoria_local,
                tiene_colapso: x.tiene_colapso,
                priorizado: x.priorizado,
                ugel: x.ugel,
                valor_final : x.valor_final,
                nivel_final : x.nivel_final,
                valor_local : x.valor_local,
                nivel_local : x.nivel_local,
                tipo_nivel : x.tipo_nivel,
                cod_agrupacion : codgroup,
                prio_dispositivo : x.prio_dispositivo,
                director : x.director,
                dni_director : x.dni_director,
                cantidad_docentes: x.cantidad_docentes,
                director_capacitado: x.director_capacitado,
                cpriorizacion_detalle: x.cpriorizacion_detalle
            });
            contador++;
            codlocal_ant = x.cod_local
            codgroup_ant = codgroup;
            count = 0;
        });
        resultData = new MatTableDataSource<any>(viewmodel);
        result = {
            resultData : resultData,
        }
        return result;
    }

    GetPriorizadasSimulacro(request : any) : any {
        let result : any;
        let resultData: MatTableDataSource<any>;
        const viewmodel: any[] = [];
        let contador = 1;
        let codgroup_ant = 0;
        let count = 0;
        request.forEach((x:any) => {
            viewmodel.push({
                cinstitucion: x.cinstitucion,
                numero: contador,
                codmodulo:x.cod_modulo,
                codlocal:x.cod_local,
                nombreie: x.cen_edu,
                nivel_riesgo_mm: x.nivel_riesgo_mm,
                nivel_riesgo_inun: x.nivel_riesgo_inun,
                nivel_riesgo_inun_fen: x.nivel_riesgo_inun_fen,
                nivel_riesgo_heladas: x.nivel_riesgo_heladas,
                nivel_riesgo_friaje: x.nivel_riesgo_friaje,
                nivel_resiliencia_ll: x.nivel_resiliencia_ll,
                nivel_resiliencia_hf: x.nivel_resiliencia_hf,
                nivel_vulnerabilidad_ll: x.nivel_vulnerabilidad_ll,
                nivel_vulnerabilidad_hf: x.nivel_vulnerabilidad_hf,
                tiene_albergue: x.tiene_albergue,
                tiene_acceso_agua: x.tiene_acceso_agua,
                tiene_acceso_alcantarillado: x.tiene_acceso_alcantarillado,
                tiene_acceso_electricidad: x.tiene_acceso_electricidad,
                tiene_internet: x.tiene_internet,
                tipo_local: x.tipo_local,
                categoria_local: x.categoria_local,
                tiene_colapso: x.tiene_colapso,
                priorizado: x.priorizado,
                ugel: x.ugel,
                valor_final : x.valor_final,
                nivel_final : x.nivel_final,
                valor_local : x.valor_local,
                nivel_local : x.nivel_local,
                tipo_nivel : x.tipo_nivel,
                prio_dispositivo : x.prio_dispositivo,
                director : x.director,
                dni_director : x.dni_director,
                cantidad_docentes: x.cantidad_docentes,
                director_capacitado: x.director_capacitado,
                cpriorizacion_detalle: x.cpriorizacion_detalle,
                tiene_plano: x.tiene_plano,
                cmodalidad: x.cmodalidad,
                ccaracteristica: x.ccaracteristica,
                tdocente: x.tdocente,
                flag_simulacro : x.flag_simulacro
            });
            contador++;
            count = 0;
        });
        resultData = new MatTableDataSource<any>(viewmodel);
        result = {
            resultData : resultData,
        }
        return result;
    }

    GetPriorizadas(request : any) : any {
        let result : any;
        let resultData: MatTableDataSource<any>;
        const viewmodel: any[] = [];
        let contador = 1;
        let codgroup_ant = 0;
        let count = 0;
        let resultFilter = request.filter((x:any)=>x.cinstitucion != 0);
        resultFilter.forEach((x:any) => {
            viewmodel.push({
                cinstitucion: x.cinstitucion,
                numero: contador,
                codmodulo:x.cod_modulo,
                codlocal:x.cod_local,
                nombreie: x.cen_edu,
                nivel_riesgo_mm: x.nivel_riesgo_mm,
                nivel_riesgo_inun: x.nivel_riesgo_inun,
                nivel_riesgo_inun_fen: x.nivel_riesgo_inun_fen,
                nivel_riesgo_heladas: x.nivel_riesgo_heladas,
                nivel_riesgo_friaje: x.nivel_riesgo_friaje,
                nivel_resiliencia_ll: x.nivel_resiliencia_ll,
                nivel_resiliencia_hf: x.nivel_resiliencia_hf,
                nivel_vulnerabilidad_ll: x.nivel_vulnerabilidad_ll,
                nivel_vulnerabilidad_hf: x.nivel_vulnerabilidad_hf,
                tiene_albergue: x.tiene_albergue,
                tiene_acceso_agua: x.tiene_acceso_agua,
                tiene_acceso_alcantarillado: x.tiene_acceso_alcantarillado,
                tiene_acceso_electricidad: x.tiene_acceso_electricidad,
                tiene_internet: x.tiene_internet,
                tipo_local: x.tipo_local,
                categoria_local: x.categoria_local,
                tiene_colapso: x.tiene_colapso,
                priorizado: x.priorizado,
                ugel: x.ugel,
                valor_final : x.valor_final,
                nivel_final : x.nivel_final,
                valor_local : x.valor_local,
                nivel_local : x.nivel_local,
                tipo_nivel : x.tipo_nivel,
                prio_dispositivo : x.prio_dispositivo,
                director : x.director,
                dni_director : x.dni_director,
                cantidad_docentes: x.cantidad_docentes,
                director_capacitado: x.director_capacitado,
                cpriorizacion_detalle: x.cpriorizacion_detalle,
                tiene_plano: x.tiene_plano,
                cmodalidad: x.cmodalidad,
                ccaracteristica: x.ccaracteristica,
                tdocente: x.tdocente,
                flag_simulacro : x.flag_simulacro
            });
            contador++;
            count = 0;
        });
        resultData = new MatTableDataSource<any>(viewmodel);
        result = {
            resultData : resultData,
        }
        return result;
    }

    GetPriorizadasDre(request : any) : any {
        let result : any;
        let resultData: MatTableDataSource<any>;
        const viewmodel: any[] = [];
        let contador = 1;
        request.filter((x:any)=>x.cinstitucion != 0).forEach((x:any) => {
            viewmodel.push({
                numero : contador,
                dre: x.dre,
                ugel: x.ugel,
                codlocal:x.codlocal,
                dni_dir : x.dni_dir,
                director : x.director,
                codmodular : x.codmodular,
                nombreie : x.nombreie,
                nivel : x.nivel,
                local : x.local,
                departamento : x.departamento,
                provincia : x.provincia,
                distrito : x.distrito,
                cpriorizacion : x.cpriorizacion,
                flag_registro : x.flag_registro,
                codigo_acta : x.codigo_acta,
                cplano : x.cplano,
                tiene_dispo : x.tiene_dispo,
                tiene_plano : x.tiene_plano,
            });
            contador++;
        });
        resultData = new MatTableDataSource<any>(viewmodel);
        result = {
            resultData : resultData,
        }
        return result;
    }

    GetDispositivosUgel(request : any, item_dispositivos : any) : any {
        let result : any;
        let resultData: MatTableDataSource<any>;
        const viewmodel: any[] = [];
        let contador = 1;
        request.forEach((x:any) => {
            viewmodel.push({
                cdipositivo : x.cdispositivo,
                dispositivo : item_dispositivos.find((f:any)=>f.cdipositivo === x.cdispositivo)?.dispositivo,
                estado : true,
                unidad_medida : item_dispositivos.find((f:any)=>f.cdipositivo === x.cdispositivo)?.unidad_medida
            });
            contador++;
        });
        resultData = new MatTableDataSource<any>(viewmodel);
        result = {
            resultData : resultData,
        }
        return result;
    }

    GetProgramadoActa(listdispositivo : any, listacta : any) : any {
        let response : any = {
            finalizado : false,
            result : []
        }
        let flag_finalizado : boolean = false;
        let result : any[] = [];
        listdispositivo.forEach((element:any) => {
            result.push({
                cdispositivo : element.cdipositivo,
                dispositivo : element.dispositivo,
                unidad_medida : element.unidad_medida,
                cdispositivo_item: listacta.find((x:any) => x.cdispositivo === element.cdipositivo) === undefined ? 0 : listacta.find((x:any) => x.cdispositivo === element.cdipositivo)?.cdispositivo_item_detalle,
                checked: listacta.find((x:any) => x.cdispositivo === element.cdipositivo) === undefined ? false : true,
                orden : listacta.find((x:any) => x.cdispositivo === element.cdipositivo) === undefined ? 100 : listacta.find((x:any) => x.cdispositivo === element.cdipositivo)?.orden
            });
            flag_finalizado = listacta.filter((x:any) => x.finalizado).length > 0
        });
        // Sort result by "orden" in ascending order
        result.sort((a, b) => a.orden - b.orden);
        response.finalizado = flag_finalizado;
        response.result = result;
        return response;
    }

    GetDirectoresFicha(request : GetDocumentosListResponse[]) : MatTableDataSource<any> {
        let resultData: MatTableDataSource<any>;
        const viewmodel: any[] = [];
        request.forEach(x => {
            viewmodel.push({
                codlocal: x.codlocal,
                codmodular:x.codmodular,
                dni_director: x.dni_director,
                director:x.director,
                tienepgrd: x.tienepgrd,
                pgrdnumerord: x.pgrdnumerord,
                pgrdnombre:x.pgrdnombre,
                pgrdaniovigencia: x.pgrdaniovigencia,
                pgrdurlarchivoplan: x.pgrdurlarchivoplan,
                pgrdurlarchivord: x.pgrdurlarchivord,
                pgrdestado: x.pgrdestado,
                pgrdaccion : x.pgrdaccion,
                pgrdaccionpeligro : x.pgrdaccionpeligro,
                pgrdaccionpeligro_descripcion : x.pgrdaccionpeligro_descripcion,
                pgrdaccionurl : x.pgrdaccionurl,
                pgrdaccionestado : x.pgrdaccionestado,
                tieneplano : x.tieneplano,
                planourldireccion : x.planourldireccion,
                planodireccionestado : x.planodireccionestado,
                planourlpuerta : x.planourlpuerta,
                planopuertaestado : x.planopuertaestado,
                planourlmural : x.planourlmural,
                planomuralestado : x.planomuralestado,
                planourlotros : x.planourlotros,
                planootrosestado : x.planootrosestado,
                tienecroquis : x.tienecroquis,
                croquisurldireccion : x.croquisurldireccion,
                croquisdireccionestado : x.croquisdireccionestado,
                croquisurlpuerta : x.croquisurlpuerta,
                croquispuertaestado : x.croquispuertaestado,
                croquisurlmural : x.croquisurlmural,
                croquismuralestado : x.croquismuralestado,
                croquisurlotros : x.croquisurlotros,
                croquisotrosestado : x.croquisotrosestado,
                niveles : x.niveles
            });
        });
        resultData = new MatTableDataSource<any>(viewmodel);
        return resultData;
    }
}