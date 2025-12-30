export class LoginResult {
    cperfil: number;
    perfil: string;
    sperfil: string;
    usuarioid: number;
    authenticated: boolean;

    constructor(){
        this.cperfil = 0;
        this.perfil = "";
        this.sperfil = "";
        this.usuarioid = 0;
        this.authenticated = false;
    }
}