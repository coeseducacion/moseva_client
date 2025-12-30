import { LoginResult } from "../result/list_login.result";

export class LoginResponse {
    result: LoginResult;

    constructor(){
        this.result = new LoginResult();
    }
}