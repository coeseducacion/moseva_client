import { ListModulesResult } from "../result/list_module.result";

export class ListModulesResponse {
    rows: ListModulesResult[];

    constructor() {
        this.rows = [];
    }
}