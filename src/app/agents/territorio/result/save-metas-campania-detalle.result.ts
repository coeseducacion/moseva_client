export class SaveMetasCampaniaDetalleResult {
    public campaniaid: number;
    public denominacion: string;
    public periodo: string;
    public medios: string;
    public comentario: string;
    constructor(){
        this.campaniaid = 0;
        this.denominacion = "";
        this.periodo = "";
        this.medios = "";
        this.comentario = "";
    }
}