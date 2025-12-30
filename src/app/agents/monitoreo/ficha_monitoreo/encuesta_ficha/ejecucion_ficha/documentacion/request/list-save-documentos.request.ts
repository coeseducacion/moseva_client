export class ListSaveDocumentRequest {
    public codlocal: string;
    public dni: string;
    public pgrd: boolean;
    public numrd: string;
    public fechard: string;
    public accion: boolean;
    public peligro: number;
    public plano: boolean;
    public croquis: boolean;
    
    constructor () {
        this.codlocal= "";
        this.dni = "";
        this.pgrd = false;
        this.numrd = "";
        this.fechard = "";
        this.accion = false;
        this.peligro = 0;
        this.plano = false;
        this.croquis = false;
    }

}