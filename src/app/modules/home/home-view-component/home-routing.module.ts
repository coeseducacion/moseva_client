import { NgModule } from '@angular/core';
import { Routes, RouterModule, CanActivate } from '@angular/router';
import { HomeViewComponentComponent } from './home-view-component.component';
import { PlataformViewComponent } from '../plataform-view/plataform-view.component';
import { AuthGuard } from 'src/app/shared/auth.guard';

/*Componentes */
import { ListaFichaMonitoreoComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-ficha-monitoreo/lista-ficha-monitoreo.component';
import { ListaInstitucionComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-institucion/lista-institucion.component';
import { FichaLlenadoComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-llenado/ficha-llenado.component';
import { MetasFisicasComponent } from '../../territorio/metas-fisicas/metas-fisicas.component';
import { DetalleMetasFisicasComponent } from '../../territorio/metas-fisicas/detalle-metas-fisicas/detalle-metas-fisicas.component';
import { ActasIeComponent } from '../../monitoreo/plan_multisectorial/actas-ie/actas-ie.component';
import { DistribucionKitsComponent } from '../../monitoreo/plan_multisectorial/mantenimiento/distribucion-kits/distribucion-kits.component';
import { PriorizacionKitsComponent } from '../../monitoreo/plan_multisectorial/mantenimiento/priorizacion-kits/priorizacion-kits.component';
import { KitsIeComponent } from '../../monitoreo/plan_multisectorial/reporte-plan/kits-ie/kits-ie.component';
import { KitsUgelComponent } from '../../monitoreo/plan_multisectorial/reporte-plan/kits-ugel/kits-ugel.component';
import { FichaAvanceComponent } from '../../monitoreo/ficha_monitoreo/reporte_ficha/ficha-avance/ficha-avance.component';
import { MantenimientoFichaComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/mantenimiento-ficha/mantenimiento-ficha.component';
import { ProgramacionMetasFisicasComponent } from '../../territorio/metas-fisicas/programacion-metas-fisicas/programacion-metas-fisicas.component';
import { CampaniaMetasFisicasComponent } from '../../territorio/metas-fisicas/campania-metas-fisicas/campania-metas-fisicas.component';
import { SeguridadMetasFisicasComponent } from '../../territorio/metas-fisicas/seguridad-metas-fisicas/seguridad-metas-fisicas.component';
import { CapacitacionMetasFisicasComponent } from '../../territorio/metas-fisicas/ejecutado/capacitacion-metas-fisicas/capacitacion-metas-fisicas.component';
import { ProgramadoCampaniaMetasFisicasComponent } from '../../territorio/metas-fisicas/programado/programado-campania-metas-fisicas/programado-campania-metas-fisicas.component';
import { ViewProgramacionEjecucionComponent } from '../../territorio/metas-fisicas/view-programacion-ejecucion/view-programacion-ejecucion.component';
import { EjecutadoSeguridadMetasFisicasComponent } from '../../territorio/metas-fisicas/ejecutado/ejecutado-seguridad-metas-fisicas/ejecutado-seguridad-metas-fisicas.component';
import { ModulosMetasFisicasComponent } from '../../territorio/metas-fisicas/modulos-metas-fisicas/modulos-metas-fisicas.component';
import { AccionesTransversalesComponent } from '../../territorio/metas-fisicas/acciones-transversales/acciones-transversales.component';
import { ListaInstitucionCerradoComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-institucion-cerrado/lista-institucion-cerrado.component';
import { PeriodoReporteComponent } from '../../territorio/reporte-territorio/periodo-reporte/periodo-reporte.component';
import { ExportarReporteComponent } from '../../territorio/reporte-territorio/exportar-reporte/exportar-reporte.component';
import { RevisionMetasComponent } from '../../territorio/revision-metas/revision-metas/revision-metas.component';
import { ReporteInformeComponent } from '../../territorio/revision-metas/reporte-informe/reporte-informe.component';
import { CogiredePlanesComponent } from '../../territorio/revision-metas/cogirede-planes/cogirede-planes.component';
import { PriorizacionGeneralComponent } from '../../monitoreo/priorizacion/priorizacion-general/priorizacion-general.component';
import { RevisionPriorizacionComponent } from '../../monitoreo/priorizacion/revision-priorizacion/revision-priorizacion.component';
import { ModulosFichaComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/modulos-ficha/modulos-ficha.component';
import { DocumentacionComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/documentacion/documentacion.component';
import { ProgramacionEmssComponent } from '../../territorio/metas-fisicas/programado/programacion-emss/programacion-emss.component';
import { EjecucionEmssComponent } from '../../territorio/metas-fisicas/ejecutado/ejecucion-emss/ejecucion-emss.component';
import { DispositivoComponent } from '../../seguridad/dispositivo/dispositivo.component';
import { AprobacionComisionadoComponent } from '../../monitoreo/priorizacion/aprobacion-comisionado/aprobacion-comisionado.component';
import { PlanDocumentoComponent } from '../../plantrabajo/plan-documento/plan-documento.component';
import { DashboardPriorizacionComponent } from '../../monitoreo/priorizacion/dashboard-priorizacion/dashboard-priorizacion.component';
import { ProgramaPriorizacionComponent } from '../../monitoreo/priorizacion/programa-priorizacion/programa-priorizacion.component';
import { ProgramaDispositivoComponent } from '../../monitoreo/priorizacion/programa-dispositivo/programa-dispositivo.component';
import { ListaPriorizacionComponent } from '../../monitoreo/priorizacion/lista-priorizacion/lista-priorizacion.component';
import { ListaCotejoComponent } from '../../monitoreo/lista_cotejo/lista-cotejo/lista-cotejo.component';
import { ListaEncuestaComponent } from '../../monitoreo/lista_cotejo/lista-encuesta/lista-encuesta.component';
import { ReporteListaCotejoComponent } from '../../monitoreo/lista_cotejo/reporte-lista-cotejo/reporte-lista-cotejo.component';
import { FichaComponent } from '../../configuracion/ficha/ficha.component';
import { PriorizacionComponent } from '../../configuracion/priorizacion/priorizacion.component';
import { FichaMantComponent } from '../../configuracion/ficha-mant/ficha-mant.component';
import { MetasComponent } from '../../configuracion/metas/metas.component';
import { MetasMantComponent } from '../../configuracion/metas-mant/metas-mant.component';
import { UsuarioComponent } from '../../configuracion/usuario/usuario.component';
import { UsuarioMantComponent } from '../../configuracion/usuario-mant/usuario-mant.component';
import { AprobacionDispositivoComponent } from '../../seguridad/aprobacion-dispositivo/aprobacion-dispositivo.component';
import { AvanceDispositivoComponent } from '../../seguridad/reporte/avance-dispositivo/avance-dispositivo.component';
import { ProgramadoGeneralComponent } from '../../territorio/metas-fisicas/programado/programado-general/programado-general.component';
import { CogPlanEjecucionComponent } from '../../territorio/acciones-transversales/ejecucion-acciones-transversales/cog-plan-ejecucion.component';
import { FichaDashboardComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-dashboard/ficha-dashboard.component';
import { SimulacroIeComponent } from '../../simulacro/simulacro-ie/simulacro-ie.component';
import { SimulacroReporteComponent } from '../../simulacro/simulacro-reporte/simulacro-reporte.component';
import { SimulacroReporteDreComponent } from '../../simulacro/simulacro-reporte-dre/simulacro-reporte-dre.component';
import { FichaRegionValidacionComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-region-validacion/ficha-region-validacion.component';
import { FichaLevantamientoObsComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-levantamiento-obs/ficha-levantamiento-obs.component';
import { FichaOdenagedValidacionComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-odenaged-validacion/ficha-odenaged-validacion.component';

/* Utils */
import { AppConstants } from 'src/app/shared/app.constants';
import { FichaEncuestaComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-encuesta/ficha-encuesta.component';
import { ValidacionPlanoComponent } from '../../seguridad/validacion-plano/validacion-plano.component';
import { CapacitacionMetasFisicasViewComponent } from '../../territorio/metas-fisicas/ejecutado/capacitacion-metas-fisicas-view/capacitacion-metas-fisicas-view.component';
import { CampaniaMetasFisicasViewComponent } from '../../territorio/metas-fisicas/campania-metas-fisicas-view/campania-metas-fisicas-view.component';
import { EjecucionEmssViewComponent } from '../../territorio/metas-fisicas/ejecutado/ejecucion-emss-view/ejecucion-emss-view.component';
import { FichaRegionValidacionDocComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-region-validacion-doc/ficha-region-validacion-doc.component';
import { FichaOdenagedValidacionDocComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-odenaged-validacion-doc/ficha-odenaged-validacion-doc.component';




const routes: Routes = [
    {
        path: 'plataform-view', component: HomeViewComponentComponent, children:[
            { path:'', component: PlataformViewComponent,canActivate:[AuthGuard],data:{
                role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Supervisor,AppConstants.RolesPlataform.Monitor,AppConstants.RolesPlataform.Macro,
                    AppConstants.RolesPlataform.Regional,AppConstants.RolesPlataform.CoorLocal,AppConstants.RolesPlataform.AsisAdm,AppConstants.RolesPlataform.DirReg,
                    AppConstants.RolesPlataform.EspecDRE,AppConstants.RolesPlataform.Leads, AppConstants.RolesPlataform.MonOdeg]
            } },
        ]
    },
    {
        path: 'lista-ficha-monitoreo/:formularioId',component: HomeViewComponentComponent,children:[
            { path:'', component: ListaFichaMonitoreoComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.CoorLocal} },
            { path:'lista-institucion/:fichaId',component:ListaInstitucionComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.CoorLocal} },
            { path:'lista-institucion-cerrado/:fichaId',component:ListaInstitucionCerradoComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.CoorLocal} },
            { path:'modulo-ficha-monitoreo/:fichaId',component:ModulosFichaComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.CoorLocal} },
            { path:'documentos-ficha-monitoreo/:fichaId',component:DocumentacionComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.CoorLocal} },
            { path: 'ficha-llenado/:institucionId',component: FichaLlenadoComponent,canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.CoorLocal} },
            { path: 'ficha-encuesta/:institucionId',component: FichaEncuestaComponent,canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.CoorLocal} }
        ],
    },
    {
        path: 'ficha-dashboard/:formularioId',component: HomeViewComponentComponent,children:[
            { path:'', component: FichaDashboardComponent, canActivate:[AuthGuard],data:{role:[AppConstants.RolesPlataform.CoorLocal, AppConstants.RolesPlataform.EspecDRE,
                AppConstants.RolesPlataform.Monitor, AppConstants.RolesPlataform.Macro, AppConstants.RolesPlataform.MonOdeg, AppConstants.RolesPlataform.Admin]
            } },
        ],
    },
    {
        path: 'modulos-metas-fisicas/:formularioId',component: HomeViewComponentComponent,children:[
            { path:'', component: ModulosMetasFisicasComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
        ],
    },
    {
        path: 'acciones-transversales/:formularioId',component: HomeViewComponentComponent,children:[
            { path:'', component: AccionesTransversalesComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'detalle-metas-fisicas/:cmeta',component:DetalleMetasFisicasComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
        ],
    },
    {
        path:'metas-fisicas/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:MetasFisicasComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'detalle-metas-fisicas/:cmeta',component:DetalleMetasFisicasComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'programacion-metas-fisicas/:cmap',component:ProgramacionMetasFisicasComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'campania-metas-fisicas/:cmap',component:CampaniaMetasFisicasComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'seguridad-metas-fisicas/:cmap',component:SeguridadMetasFisicasComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'capacitacion-metas-fisicas/:cmap',component:CapacitacionMetasFisicasComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'programado-campania-metas-fisicas/:cmap',component:ProgramadoCampaniaMetasFisicasComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'view-programacion-ejecucion/:actividad',component:ViewProgramacionEjecucionComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'ejecutado-seguridad-metas-fisicas/:cmap',component:EjecutadoSeguridadMetasFisicasComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'revision-metas-fisicas/:cmap',component:RevisionMetasComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.Monitor} },
            { path:'programacion-emss/:cmap',component:ProgramacionEmssComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'ejecucion-emss/:cmap',component:EjecucionEmssComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
        ]
    },
    {
        path: 'periodo-reporte/:formularioId',component: HomeViewComponentComponent,children:[
            { path:'', component: PeriodoReporteComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'exportar-reporte/:cpertrim', component: ExportarReporteComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
        ],
    },
    {
        path:'actas-ie/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:ActasIeComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.CoorLocal} },
        ]
    },
    {
        path:'priorizacion-kits/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:PriorizacionKitsComponent, canActivate:[AuthGuard],
              data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
              }
            },
        ]
    },
    {
        path:'distribucion-kits/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:DistribucionKitsComponent, canActivate:[AuthGuard],
              data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
              }
            },
        ]
    },
    {
        path:'kits-ugel/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:KitsUgelComponent, canActivate:[AuthGuard],
              data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor,AppConstants.RolesPlataform.Supervisor]
              }
            },
        ]
    },
    {
        path:'kits-ie/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:KitsIeComponent, canActivate:[AuthGuard],
              data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor,AppConstants.RolesPlataform.Supervisor]
              }
            },
        ]
    },
    {
        path:'mantenimiento-ficha/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component : MantenimientoFichaComponent, canActivate:[AuthGuard],
              data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
              }
            },
        ]
    },
    {
        path:'ficha-avance/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:FichaAvanceComponent, canActivate:[AuthGuard],
              data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Supervisor,AppConstants.RolesPlataform.Monitor,
                        AppConstants.RolesPlataform.Macro,AppConstants.RolesPlataform.Regional,AppConstants.RolesPlataform.Regional,
                        AppConstants.RolesPlataform.DirReg,AppConstants.RolesPlataform.EspecDRE,AppConstants.RolesPlataform.Leads]
              }
            }
        ]
    },
    {
        path:'validacion-ficha-region/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:FichaRegionValidacionComponent, canActivate:[AuthGuard],
              data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor,AppConstants.RolesPlataform.EspecDRE]
              }
            },
            { path: 'validacion-documento/:ugelId/:cficha',component: FichaRegionValidacionDocComponent,canActivate:[AuthGuard],data:{role:[AppConstants.RolesPlataform.EspecDRE,AppConstants.RolesPlataform.MonOdeg,AppConstants.RolesPlataform.Monitor]} }
        ]
    },
    {
        path:'validacion-ficha-odenaged/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:FichaOdenagedValidacionComponent, canActivate:[AuthGuard], data:{ role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor,AppConstants.RolesPlataform.Macro]}},
            { path: 'validacion-odenaged-documento/:ugelId/:cficha',component: FichaOdenagedValidacionDocComponent,canActivate:[AuthGuard],data:{role:[AppConstants.RolesPlataform.Monitor]} }
        ]
    },
    {
        path:'ficha-levantamiento-documentos/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:FichaLevantamientoObsComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.CoorLocal}},
        ]
    },
    {
        path:'revision-metas-fisicas/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:RevisionMetasComponent, canActivate:[AuthGuard],
              data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
              }
            },
            {   path:'detalle-metas-fisicas/:cmeta',component:DetalleMetasFisicasComponent, canActivate:[AuthGuard],
                data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
                }
            },
            {   path:'programacion-metas-fisicas/:cmap',component:ProgramacionMetasFisicasComponent, canActivate:[AuthGuard],
                data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
                }
            },
            { path:'campania-metas-fisicas/:cmap',component:CampaniaMetasFisicasComponent, canActivate:[AuthGuard],
                data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
                }
            },
            { path:'seguridad-metas-fisicas/:cmap',component:SeguridadMetasFisicasComponent, canActivate:[AuthGuard],
                data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
                }
            },
            { path:'capacitacion-metas-fisicas/:cmap',component:CapacitacionMetasFisicasComponent, canActivate:[AuthGuard],data:{
                role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
                } 
            },
            { path:'programado-campania-metas-fisicas/:cmap',component:ProgramadoCampaniaMetasFisicasComponent, canActivate:[AuthGuard],data:{
                role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
                }
            },
            { path:'view-programacion-ejecucion/:actividad',component:ViewProgramacionEjecucionComponent, canActivate:[AuthGuard],data:{
                role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
                }
            },
            { path:'ejecutado-seguridad-metas-fisicas/:cmap',component:EjecutadoSeguridadMetasFisicasComponent, canActivate:[AuthGuard],data:{
                role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
                }
            },
            { path:'revision-metas-fisicas/:cmap',component:RevisionMetasComponent, canActivate:[AuthGuard],data:{
                role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
                }
            },
            { path:'ejecucion-emss-view/:cmap',component:EjecucionEmssViewComponent, canActivate:[AuthGuard],data:{
                role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
                }
            },
        ]
    },
    {
        path:'reporte-informe/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:ReporteInformeComponent, canActivate:[AuthGuard],
              data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]
              }
            },
        ]
    },
    {
        path:'cogirede-plan/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:CogiredePlanesComponent, canActivate:[AuthGuard], data:{role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.MonOdeg,AppConstants.RolesPlataform.Macro]}},
            {   path:'detalle-metas-fisicas/:cmeta',component:DetalleMetasFisicasComponent, canActivate:[AuthGuard],
                data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.MonOdeg,AppConstants.RolesPlataform.Macro]
                }
            },
            {   path:'programacion-metas-fisicas/:cmap',component:ProgramacionMetasFisicasComponent, canActivate:[AuthGuard],
                data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.MonOdeg,AppConstants.RolesPlataform.Macro]
                }
            },
            { path:'campania-metas-fisicas-view/:cmap',component:CampaniaMetasFisicasViewComponent, canActivate:[AuthGuard],
                data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Macro]
                }
            },
            { path:'seguridad-metas-fisicas/:cmap',component:SeguridadMetasFisicasComponent, canActivate:[AuthGuard],
                data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.MonOdeg,AppConstants.RolesPlataform.Macro]
                }
            },
            { path:'capacitacion-metas-fisicas-view/:cmap',component:CapacitacionMetasFisicasViewComponent, canActivate:[AuthGuard],data:{
                role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Macro]
                } 
            },
            { path:'programado-campania-metas-fisicas/:cmap',component:ProgramadoCampaniaMetasFisicasComponent, canActivate:[AuthGuard],data:{
                role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.MonOdeg,AppConstants.RolesPlataform.Macro]
                }
            },
            { path:'view-programacion-ejecucion/:actividad',component:ViewProgramacionEjecucionComponent, canActivate:[AuthGuard],data:{
                role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.MonOdeg,AppConstants.RolesPlataform.Macro]
                }
            },
            { path:'ejecutado-seguridad-metas-fisicas/:cmap',component:EjecutadoSeguridadMetasFisicasComponent, canActivate:[AuthGuard],data:{
                role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.MonOdeg,AppConstants.RolesPlataform.Macro]
                }
            },
            { path:'revision-metas-fisicas/:cmap',component:RevisionMetasComponent, canActivate:[AuthGuard],data:{
                role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.MonOdeg,AppConstants.RolesPlataform.Macro]
                }
            },
            { path:'ejecucion-emss-view/:cmap',component:EjecucionEmssViewComponent, canActivate:[AuthGuard],data:{
                role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.MonOdeg,AppConstants.RolesPlataform.Macro]
                }
            },
        ]
    },
    {
        path:'lista-priorizacion/:formularioId',component: HomeViewComponentComponent, children:[
            { path:'', component: ListaPriorizacionComponent, canActivate:[AuthGuard],data: { role:[AppConstants.RolesPlataform.Admin, AppConstants.RolesPlataform.CoorLocal] }},
            { path:'priorizacion-general/:fichaId', component: PriorizacionGeneralComponent, canActivate:[AuthGuard],data: { role:[AppConstants.RolesPlataform.Admin, AppConstants.RolesPlataform.CoorLocal, AppConstants.RolesPlataform.Macro] }}
        ]
    },
    {
        path:'revision-priorizacion/:formularioId',component: HomeViewComponentComponent, children:[
            { path:'', component: RevisionPriorizacionComponent, canActivate:[AuthGuard],data: { role:[AppConstants.RolesPlataform.Admin, AppConstants.RolesPlataform.EspecDRE] }},
        ]
    },
    {
        path:'lista-encuesta/:formularioId',component: HomeViewComponentComponent, children:[
            { path:'', component: ListaEncuestaComponent, canActivate:[AuthGuard],data: { role:[AppConstants.RolesPlataform.Admin, AppConstants.RolesPlataform.EspecDRE] }},
            { path:'lista-cotejo/:encuestaId', component: ListaCotejoComponent, canActivate:[AuthGuard],data: { role:[AppConstants.RolesPlataform.Admin, AppConstants.RolesPlataform.EspecDRE] }},
        ]
    },
    {
        path:'reporte-lista-cotejo/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:ReporteListaCotejoComponent, canActivate:[AuthGuard],
              data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor,AppConstants.RolesPlataform.MonOdeg]
              }
            },
        ]
    },
    {
        path:'aprobacion-priorizacion/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:AprobacionComisionadoComponent, canActivate:[AuthGuard],
              data:{
                    role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor,AppConstants.RolesPlataform.MonOdeg,AppConstants.RolesPlataform.Macro]
              }
            },
        ],
    },
    {
        path:'dashboard-priorizacion/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:DashboardPriorizacionComponent, canActivate:[AuthGuard],
                data:{
                      role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor,AppConstants.RolesPlataform.Macro]
                }
            },
        ],
    },
    {
        path:'ficha/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:FichaComponent, canActivate:[AuthGuard], data:{ role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]}},
            { path:'ficha-mant/:fichaId',component:FichaMantComponent, canActivate:[AuthGuard], data:{ role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]}},
        ]
    },
    {
        path:'priorizacion/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:PriorizacionComponent, canActivate:[AuthGuard], data:{ role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]}},
        ]
    },
    {
        path:'metas/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:MetasComponent, canActivate:[AuthGuard], data:{ role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]}},
            { path:'metas-mant/:periodoId',component:MetasMantComponent, canActivate:[AuthGuard], data:{ role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]}},
        ]
    },
    {
        path:'usuario/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:UsuarioComponent, canActivate:[AuthGuard], data:{ role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]}},
            { path:'usuario-mant/:usuarioId',component:UsuarioMantComponent, canActivate:[AuthGuard], data:{ role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]}},
        ]
    },
    {
        path:'actas-dispositivo/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:DispositivoComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.CoorLocal} },
        ]
    },
    {
        path:'aprob-acta-dispositivo/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:AprobacionDispositivoComponent, canActivate:[AuthGuard],data:{role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]} },
        ]
    },
    {
        path:'validacion-plano/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:ValidacionPlanoComponent, canActivate:[AuthGuard],data:{role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.Monitor]} },
        ]
    },
    {
        path:'rep-avance-dispositivo/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:AvanceDispositivoComponent, canActivate:[AuthGuard],data:{role:[AppConstants.RolesPlataform.Admin,AppConstants.RolesPlataform.EspecDRE]} },
        ]
    },
    {
        path: 'plan-trabajo-archivo/:formularioId',component: HomeViewComponentComponent,children:[
            { path:'', component: PlanDocumentoComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
        ],
    },
    {
        path: 'programa-priorizacion/:formularioId',component: HomeViewComponentComponent,children:[
            { path:'', component: ProgramaPriorizacionComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.CoorLocal} },
        ],
    },
    {
        path: 'programa-dispositivo/:formularioId',component: HomeViewComponentComponent,children:[
            { path:'', component: ProgramaDispositivoComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.AsisAdm} },
        ],
    },
    {
        path: 'programado-general/:formularioId',component: HomeViewComponentComponent,children:[
            { path:'', component: ProgramadoGeneralComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'programacion-metas-fisicas/:cmap',component:ProgramacionMetasFisicasComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'programado-campania-metas-fisicas/:cmap',component:ProgramadoCampaniaMetasFisicasComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'seguridad-metas-fisicas/:cmap',component:SeguridadMetasFisicasComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
            { path:'programacion-emss/:cmap',component:ProgramacionEmssComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
        ],
    },
    {
        path: 'cog-plan-ejecucion/:formularioId',component: HomeViewComponentComponent,children:[
            { path:'', component: CogPlanEjecucionComponent, canActivate:[AuthGuard],data:{role:AppConstants.RolesPlataform.EspecDRE} },
        ],
    },
    {
        path:'simulacro-ie/:formularioId',component:HomeViewComponentComponent, children:[
            { path:'',component:SimulacroIeComponent, canActivate:[AuthGuard],
              data:{
                    role:[AppConstants.RolesPlataform.CoorLocal]
              }
            }
        ]
    },
    {
        path:'simulacro-reporte/:formularioId',component:HomeViewComponentComponent, children:[
            {
                path:'',component: SimulacroReporteComponent, canActivate:[AuthGuard],
                data:{
                        role:[AppConstants.RolesPlataform.Macro, AppConstants.RolesPlataform.Monitor ]
                }
            }
        ]
    },
    {
        path:'simulacro-reporte-dre/:formularioId',component:HomeViewComponentComponent, children:[
            {
                path:'',component: SimulacroReporteDreComponent, canActivate:[AuthGuard],
                data:{
                        role:[AppConstants.RolesPlataform.EspecDRE ]
                }
            }
        ]
    }
]

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
  })
  export class HomeRoutingModule { }