export class ListUgelPIE {
    metasplanieid : number;
    metasaccionid : number;
    ugelid : number;
    dreid : number;
    ugel : string;
    programado_anual : number;
    programado : number;
    ejecutado : number;
    url_archivo : string;

    constructor() {
        this.metasplanieid = 0;
        this.metasaccionid = 0;
        this.ugelid = 0;
        this.dreid = 0;
        this.ugel = "";
        this.programado_anual = 0;
        this.programado = 0;
        this.ejecutado = 0;
        this.url_archivo = "";
    }
}