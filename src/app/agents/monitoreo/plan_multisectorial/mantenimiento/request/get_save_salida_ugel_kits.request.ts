export class ListSaveSalidaUgelKitsRequest {
    fecha_registros : string;
    fecha_estimados : string;
    fecha_registro : Date;
    fecha_estimado : Date;
    fecha_entrega : Date;
    arraycdetalle : number[];
    arraycantidad : number[];
    destado : string;
    region : string;
    ugel : string;
    cantidad_kits : number;
    cantidad_iiee : number;
    orden : string;
    tipo : string;
    nro_pecosa : string;
    nro_kits_enviados : number;
    constructor(){
        this.fecha_registros = "";
        this.fecha_estimados = "";
        this.fecha_registro = new Date();
        this.fecha_estimado = new Date();
        this.fecha_entrega = new Date();
        this.arraycdetalle = [];
        this.arraycantidad = [];
        this.destado = "";
        this.region = "";
        this.ugel = "";
        this.cantidad_kits = 0;
        this.cantidad_iiee = 0;
        this.orden = "";
        this.tipo = "";
        this.nro_pecosa = "";
        this.nro_kits_enviados = 0;
    }
}