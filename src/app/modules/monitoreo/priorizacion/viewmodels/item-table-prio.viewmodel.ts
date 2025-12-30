export class ItemTablePrioViewModel {
    cinstitucion: number;
    numero: number;
    codmodulo: string;
    codlocal: string;
    nombreie: string;
    cantidad_capacitados: number;
    nivel: string;
    caract: string;
    director: string;
    dni_director: string;
    area: string;
    dre: string;
    priorizado: string;
    ugel: string;
    valor_final: number;
    nivel_final: string;
    valor_local: number;
    nivel_local: string;
    tipo_nivel: number;
    cod_agrupacion: number;
    prio_dispositivo: string;
    constructor() {
        this.cinstitucion = 0;
        this.numero = 0;
        this.codmodulo = "";
        this.codlocal = "";
        this.nombreie = "";
        this.cantidad_capacitados = 0;
        this.caract = "";
        this.nivel = "";
        this.director = "";
        this.dni_director = "";
        this.area = "";
        this.dre = "";
        this.priorizado = "";
        this.ugel = "";
        this.valor_final = 0;
        this.nivel_final = "";
        this.valor_local = 0;
        this.nivel_local = "";
        this.tipo_nivel = 0;
        this.cod_agrupacion = 0;
        this.prio_dispositivo = "";
    }
}