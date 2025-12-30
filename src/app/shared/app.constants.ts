export class AppConstants {
    // STATIC ROLES
    static RolesPlataform = class {
        static readonly Admin = "Admin";
        static readonly Supervisor = "Supervisor";
        static readonly Monitor = "Monitor";
        static readonly Macro = "Macro";
        static readonly Regional = "Regional";
        static readonly CoorLocal = "CoorLocal";
        static readonly AsisAdm = "AsisAdm";
        static readonly DirReg = "DirReg";
        static readonly EspecDRE = "EspecDRE";
        static readonly Leads = "Leads";
        static readonly MonOdeg = "MonOdeg";
    };

    static NivelesPeligro = class {
        static readonly Alto = 3;
        static readonly Medio = 2;
        static readonly Bajo = 1;
    }

    static Actividades = class {
        static readonly Seguridad = "5005585";
    }
    static Metas = class {
        static readonly Fisicas = "METAS FISICAS";
    }
    static Dispositivos = class {
        static readonly ExportarActa = "Generar archivo";
        static readonly SubirActa = "Archivo subido correctamente";
        static readonly EliminarActa = "Eliminado correctamente";
    }
    static TipoArchivoIe = class {
        static readonly plan = "PLAN GRD";
        static readonly rd = "RD PLAN GRD";
        static readonly accion = "ACCION CONTINGENCIA";
        static readonly plano = "PLANO";
        static readonly croquis = "CROQUIS";
    }
    static Caracteristica = class {
        static readonly NoAplica = "No aplica";
        static readonly Completo = "Polidocente Completo";
        static readonly Multigrado = "Polidocente Multigrado";
        static readonly Unidocente = "Unidocente";
    }
}