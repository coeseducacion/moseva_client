import { SaveAccionesPcResult } from "../result/save-acciones-pc.result";

export class SaveAccionesPcRequest {
    public periodoid : number;
    public arrayrpta : SaveAccionesPcResult[];
    constructor () {
        this.periodoid = 0;
        this.arrayrpta = [];
    }
}