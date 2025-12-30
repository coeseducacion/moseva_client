import { SaveccionesResult } from "../result/save-acciones-cogirede.result";

export class SaveccionesRequest {
    public periodoid : number;
    public arrayrpta : SaveccionesResult[];
    constructor () {
        this.periodoid = 0;
        this.arrayrpta = [];
    }
}