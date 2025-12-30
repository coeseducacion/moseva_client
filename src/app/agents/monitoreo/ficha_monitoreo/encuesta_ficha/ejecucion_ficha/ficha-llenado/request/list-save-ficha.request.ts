import { ListSaveFichaResult } from "../result/list-save-ficha.result";

export class ListSaveFichaRequest {
    public cfichacabecera: number;
    public cficha: number;
    public cinstitucion: number;
    public tipo: number;
    public arrayrpta: ListSaveFichaResult[];
    
    constructor () {
        this.cfichacabecera= 0;
        this.cficha = 0;
        this.cinstitucion = 0;
        this.tipo = 0;
        this.arrayrpta = [];
    }

}