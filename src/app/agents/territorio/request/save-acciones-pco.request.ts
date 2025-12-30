import { SaveccionesPcoResult } from "../result/save-acciones-pco.result";

export class SaveccionesPcoRequest {
    public periodoid : number;
    public arrayrpta : SaveccionesPcoResult[];
    constructor () {
        this.periodoid = 0;
        this.arrayrpta = [];
    }
}