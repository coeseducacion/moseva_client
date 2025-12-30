export class ListFichaCabeceraRequest {
    public fichaid: number;
    public fichacabeceraid: number;
    public codmodular: string;
    public institucionid: number;
    public mantenimiento: string;
    
    constructor () {
        this.fichaid = 0;
        this.fichacabeceraid = 0;
        this.institucionid = 0;
        this.codmodular = "";
        this.mantenimiento = "";
    }

}