export class ListInstitucionAsigPlanMultRequest {
    anio : number;
    estadokit: number;
    cregion: number;
    cdre: number;
    cugel: number;
    estado: number;
    tipo: number;
    tipokit: string;
    cperfil: number;

    constructor(){
        this.anio = 0;
        this.estadokit = 0;
        this.cregion = 0;
        this.cdre = 0;
        this.cugel = 0;
        this.estado = 0;
        this.tipo = 0;
        this.tipokit = "";
        this.cperfil = 0;
    }
}