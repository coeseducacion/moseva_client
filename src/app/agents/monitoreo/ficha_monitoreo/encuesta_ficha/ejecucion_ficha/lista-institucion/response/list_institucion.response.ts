import { ListInstitucionResult } from "../result/list_institucion.result";

export class ListInstitucionResponse {
    result: ListInstitucionResult[];
    constructor(){
        this.result = [];
    }
}