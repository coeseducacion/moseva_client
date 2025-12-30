export class ListParametroResponse {
    codigo : number;
    dependencia: number;
    descripcion: string;
    tipo: number;
    dtipo: string;
    codminedu: string;
    estado: number;

    constructor(){
        this.codigo = 0;
        this.dependencia = 0;
        this.descripcion = "";
        this.tipo = 0;
        this.dtipo = "";
        this.codminedu = "";
        this.estado = 0;
    }
}