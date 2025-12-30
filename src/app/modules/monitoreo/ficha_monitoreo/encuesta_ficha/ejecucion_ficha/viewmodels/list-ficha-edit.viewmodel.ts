export class ListFichaEditViewmodel {
    public fichaid: number;
    public fichacabeceraid: number;
    public institucionid: number;
    public mantenimiento: string;
    public codmodular: string;
    
    constructor () {
        this.fichaid = 0;
        this.fichacabeceraid = 0;
        this.institucionid = 0;
        this.mantenimiento = "";
        this.codmodular = "";
    }

}