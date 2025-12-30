import { ListInstitucionPlanMultResult } from "../result/get_institucion_plan_mult.result";

export class ListInstitucionPlanMultResponse {
    result: ListInstitucionPlanMultResult[];
    constructor(){
        this.result = [];
    }
}