import { SaveccionesPgrdResult } from "../result/save-acciones-pgrd.result";

export class SaveccionesPgrdRequest {
    public periodoid : number;
    public arrayrpta : SaveccionesPgrdResult[];
    constructor () {
        this.periodoid = 0;
        this.arrayrpta = [];
    }
}