import { SaveMetasFormacionanualResult } from "../result/save-metas-formacion-anual.result";

export class SaveMetasFormacionanulRequest {
public metasavanceid : number;
public arrayrpta : SaveMetasFormacionanualResult[];
constructor(){
    this.metasavanceid = 0;
    this.arrayrpta = [];
}
}