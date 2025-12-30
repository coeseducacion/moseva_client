export class ListUgelPc {
    metasaccionpcid : number;
    metasaccionid: number;
    ugelid: number;
    dreid: number;
    ugel: string;
    programado: number;
    nro_resolucion: string;
    vigencia_inicio?: Date;
    vigencia_fin?: Date;
    archivo: string;
    cpeligro: number;
    peligro: string;

    constructor(){
        this.metasaccionpcid = 0;
        this.metasaccionid = 0;
        this.ugelid = 0;
        this.dreid = 0;
        this.ugel = "";
        this.programado = 0;
        this.nro_resolucion = "";
        this.vigencia_inicio = new Date;
        this.vigencia_fin = new Date;
        this.archivo = "";
        this.cpeligro = 0;
        this.peligro = "";
    }
}