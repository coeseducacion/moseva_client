export class AuthenticateUserResponse {
    usuarioid: number;
    authenticated: boolean;
    token: string;
    refreshtoken: string;
    perfiles: ListPerfil[];
    
    constructor() {
        this.usuarioid = 0;
        this.authenticated = false;
        this.token = "";
        this.refreshtoken = "";
        this.perfiles = [];
    }
}

export class ListPerfil {
    cperfil:number;
    perfil: string;
    sperfil: string;
    estado: number;
    constructor() {
        this.cperfil = 0;
        this.perfil = "";
        this.sperfil = "";
        this.estado = 0;
    }
}