export class SaveAccionesPcResult {
    public metasaccionpcid: number;
    public metasaccionid: number;
    public ugelid: number;
    public nro: string;
    public vigencia_ini: string;
    public vigencia_fin: string;
    public cpeligro: number;
    public archivo: string;
    constructor(){
        this.metasaccionpcid = 0;
        this.metasaccionid = 0;
        this.ugelid = 0;
        this.nro = "";
        this.vigencia_ini = "";
        this.vigencia_fin = "";
        this.cpeligro = 0;
        this.archivo = "";
    }
}