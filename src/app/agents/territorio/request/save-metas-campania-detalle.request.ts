import { SaveMetasCampaniaDetalleResult } from "../result/save-metas-campania-detalle.result";

export class SaveMetasCampaniaDetalleRequest {
    public avanceid : number;
    public avanceperiodoid : number;
    public arrayrpta : SaveMetasCampaniaDetalleResult[];
    constructor () {
        this.avanceid = 0;
        this.avanceperiodoid = 0;
        this.arrayrpta = [];
    }
}