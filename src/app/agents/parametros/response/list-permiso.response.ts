export class GetPermisoResponse {
    cpermiso : number;
    cperfil : number;
    caplicacion : number;
    cmodulo : number;
    iagregar : number;
    imodificar : number;
    ieliminar : number;
    iconsultar : number;
    iexportar : number;
    umodificacion : number;
    dmodificacion : string;
    fmodificacion : Date;

    constructor(){
        this.cpermiso = 0;
        this.cperfil = 0;
        this.caplicacion = 0;
        this.cmodulo = 0;
        this.iagregar = 0;
        this.imodificar = 0;
        this.ieliminar = 0;
        this.iconsultar = 0;
        this.iexportar = 0;
        this.umodificacion = 0;
        this.dmodificacion = "";
        this.fmodificacion = new Date();
    }
}