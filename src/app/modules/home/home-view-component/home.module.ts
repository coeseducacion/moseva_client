import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
/*Modules */
import { HomeRoutingModule } from './home-routing.module';
import { PlataformModule } from '../plataform-view/plataform-module.module';

/*Components */
import { HomeViewComponentComponent } from './home-view-component.component';
import { ListaFichaMonitoreoComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-ficha-monitoreo/lista-ficha-monitoreo.component';
import { ListaInstitucionComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/lista-institucion/lista-institucion.component';
import { FichaLlenadoComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-llenado/ficha-llenado.component';
import { MetasFisicasComponent } from '../../territorio/metas-fisicas/metas-fisicas.component';
import { DetalleMetasFisicasComponent } from '../../territorio/metas-fisicas/detalle-metas-fisicas/detalle-metas-fisicas.component';
import { ActasIeComponent } from '../../monitoreo/plan_multisectorial/actas-ie/actas-ie.component';
import { RegistroActaComponent } from '../../monitoreo/plan_multisectorial/modals/registro-acta/registro-acta.component';
import { PriorizacionKitsComponent } from '../../monitoreo/plan_multisectorial/mantenimiento/priorizacion-kits/priorizacion-kits.component';
import { DistribucionKitsComponent } from '../../monitoreo/plan_multisectorial/mantenimiento/distribucion-kits/distribucion-kits.component';
import { DistribucionKitsModalComponent } from '../../monitoreo/plan_multisectorial/modals/distribucion-kits-modal/distribucion-kits-modal.component';
import { DistribucionKitsUgelModalComponent } from '../../monitoreo/plan_multisectorial/modals/distribucion-kits-ugel-modal/distribucion-kits-ugel-modal.component';
import { ObservacionKitsModalComponent } from '../../monitoreo/plan_multisectorial/modals/observacion-kits-modal/observacion-kits-modal.component';
import { DatosGeneralesModalComponent } from '../modals/datos-generales-modal/datos-generales-modal.component';
import { CambioPasswordModalComponent } from '../modals/cambio-password-modal/cambio-password-modal.component';
import { KitsIeComponent } from '../../monitoreo/plan_multisectorial/reporte-plan/kits-ie/kits-ie.component';
import { KitsUgelComponent } from '../../monitoreo/plan_multisectorial/reporte-plan/kits-ugel/kits-ugel.component';
import { FichaLlenadoModalComponent } from '../../monitoreo/ficha_monitoreo/modal/ejecucion/ficha-llenado-modal/ficha-llenado-modal.component';
import { ToastComponent } from '../../modals/toast/toast.component';
import { FichaAvanceComponent } from '../../monitoreo/ficha_monitoreo/reporte_ficha/ficha-avance/ficha-avance.component';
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
import { MetasFisicasKitsComponent } from '../../territorio/modals/metas-fisicas-kits/metas-fisicas-kits.component';
import { ConfirmacionComponent } from '../../territorio/modals/confirmacion/confirmacion.component';
import { PeriodoReporteComponent } from '../../territorio/reporte-territorio/periodo-reporte/periodo-reporte.component';
import { ExportarReporteComponent } from '../../territorio/reporte-territorio/exportar-reporte/exportar-reporte.component';
import { RevisionMetasComponent } from '../../territorio/revision-metas/revision-metas/revision-metas.component';
import { ReporteInformeComponent } from '../../territorio/revision-metas/reporte-informe/reporte-informe.component';
import { CogiredePlanesComponent } from '../../territorio/revision-metas/cogirede-planes/cogirede-planes.component';
import { PriorizacionGeneralComponent } from '../../monitoreo/priorizacion/priorizacion-general/priorizacion-general.component';
import { ListaPriorizacionComponent } from '../../monitoreo/priorizacion/lista-priorizacion/lista-priorizacion.component';
import { BuscarDniComponent } from '../../monitoreo/ficha_monitoreo/modal/buscar-dni/buscar-dni.component';
import { GenericConfirmComponent } from '../../monitoreo/ficha_monitoreo/modal/generic-confirm/generic-confirm.component';
import { RevisionPriorizacionComponent } from '../../monitoreo/priorizacion/revision-priorizacion/revision-priorizacion.component';
import { ExpiredComponent } from '../../modals/session/expired/expired.component';
import { ModulosFichaComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/modulos-ficha/modulos-ficha.component';
import { DocumentacionComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/documentacion/documentacion.component';
import { ListaCotejoComponent } from '../../monitoreo/lista_cotejo/lista-cotejo/lista-cotejo.component';
import { ListaEncuestaComponent } from '../../monitoreo/lista_cotejo/lista-encuesta/lista-encuesta.component';
import { ProgramacionEmssComponent } from '../../territorio/metas-fisicas/programado/programacion-emss/programacion-emss.component';
import { EjecucionEmssComponent } from '../../territorio/metas-fisicas/ejecutado/ejecucion-emss/ejecucion-emss.component';
import { ReporteListaCotejoComponent } from '../../monitoreo/lista_cotejo/reporte-lista-cotejo/reporte-lista-cotejo.component';
import { SincronizarMefComponent } from '../../territorio/modals/sincronizar-mef/sincronizar-mef.component';
import { FichaComponent } from '../../configuracion/ficha/ficha.component';
import { GeneralComponent } from '../../configuracion/general/general.component';
import { MetasComponent } from '../../configuracion/metas/metas.component';
import { PriorizacionComponent } from '../../configuracion/priorizacion/priorizacion.component';
import { FichaMantComponent } from '../../configuracion/ficha-mant/ficha-mant.component';
import { MetasMantComponent } from '../../configuracion/metas-mant/metas-mant.component';
import { MetasModalComponent } from '../../configuracion/modals/metas-modal/metas-modal.component';
import { FichaModalComponent } from '../../configuracion/modals/ficha-modal/ficha-modal.component';
import { UsuarioComponent } from '../../configuracion/usuario/usuario.component';
import { UsuarioMantComponent } from '../../configuracion/usuario-mant/usuario-mant.component';
import { DispositivoComponent } from '../../seguridad/dispositivo/dispositivo.component';
import { DispositivoActaModalComponent } from '../../seguridad/dispositivo/modals/dispositivo-acta-modal/dispositivo-acta-modal.component';
import { DispositivoCommentModalComponent } from '../../seguridad/dispositivo/modals/dispositivo-comment-modal/dispositivo-comment-modal.component';
import { AprobacionDispositivoComponent } from '../../seguridad/aprobacion-dispositivo/aprobacion-dispositivo.component';
import { AprobacionActaModalComponent } from '../../seguridad/modals/aprobacion-acta-modal/aprobacion-acta-modal.component';
import { GenerateActaDispositivoComponent } from '../../seguridad/dispositivo/modals/generate-acta-dispositivo/generate-acta-dispositivo.component';
import { DetailActaDispositivoComponent } from '../../seguridad/dispositivo/modals/detail-acta-dispositivo/detail-acta-dispositivo.component';
import { AvanceDispositivoComponent } from '../../seguridad/reporte/avance-dispositivo/avance-dispositivo.component';
import { AprobacionComisionadoComponent } from '../../monitoreo/priorizacion/aprobacion-comisionado/aprobacion-comisionado.component';
import { PlanDocumentoComponent } from '../../plantrabajo/plan-documento/plan-documento.component';
import { ListaInstitucionModalComponent } from '../../monitoreo/ficha_monitoreo/modal/ejecucion/lista-institucion-modal/lista-institucion-modal.component';
import { DashboardPriorizacionComponent } from '../../monitoreo/priorizacion/dashboard-priorizacion/dashboard-priorizacion.component';
import { ProgramaPriorizacionComponent } from '../../monitoreo/priorizacion/programa-priorizacion/programa-priorizacion.component';
import { ProgramaDispositivoComponent } from '../../monitoreo/priorizacion/programa-dispositivo/programa-dispositivo.component';
import { ActaProgramacionComponent } from '../../monitoreo/modals/acta_programacion/acta_programacion.component';
import { ProgramadoGeneralComponent } from '../../territorio/metas-fisicas/programado/programado-general/programado-general.component';
import { CogPlanEjecucionComponent } from '../../territorio/acciones-transversales/ejecucion-acciones-transversales/cog-plan-ejecucion.component';
import { DispositivoPlanoModalComponent } from '../../seguridad/dispositivo/modals/dispositivo-plano-modal/dispositivo-plano-modal.component';
import { PlanoProgramacionComponent } from '../../monitoreo/modals/plano_programacion/plano_programacion.component';
import { PlanoProgramacionViewComponent } from '../../monitoreo/modals/plano-programacion-view/plano-programacion-view.component';
import { FichaDashboardComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-dashboard/ficha-dashboard.component';
import { SimulacroIeComponent } from '../../simulacro/simulacro-ie/simulacro-ie.component';
import { SimulacroReporteComponent } from '../../simulacro/simulacro-reporte/simulacro-reporte.component';
import { SimulacroReporteDreComponent } from '../../simulacro/simulacro-reporte-dre/simulacro-reporte-dre.component';
import { FichaEncuestaComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-encuesta/ficha-encuesta.component';
import { ValidacionPlanoComponent } from '../../seguridad/validacion-plano/validacion-plano.component';
import { AprobacionPlanoComponent } from '../../seguridad/dispositivo/modals/aprobacion-plano/aprobacion-plano.component';
import { ConfirmFichaComponent } from '../../monitoreo/modals/confirm-ficha/confirm-ficha.component';
import { SessionTimerComponent } from 'src/app/services/session/session-timer/session-timer.component';
import { CapacitacionMetasFisicasViewComponent } from '../../territorio/metas-fisicas/ejecutado/capacitacion-metas-fisicas-view/capacitacion-metas-fisicas-view.component';
import { CampaniaMetasFisicasViewComponent } from '../../territorio/metas-fisicas/campania-metas-fisicas-view/campania-metas-fisicas-view.component';
import { EjecucionEmssViewComponent } from '../../territorio/metas-fisicas/ejecutado/ejecucion-emss-view/ejecucion-emss-view.component';
import { FichaRegionValidacionComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-region-validacion/ficha-region-validacion.component';
import { FichaRegionValidacionDocComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-region-validacion-doc/ficha-region-validacion-doc.component';
import { AprobacionDocFichaComponent } from '../../monitoreo/ficha_monitoreo/modal/aprobacion-doc-ficha/aprobacion-doc-ficha.component';
import { FichaLevantamientoObsComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-levantamiento-obs/ficha-levantamiento-obs.component';
import { SubirArchivoFichaObservadaComponent } from '../../monitoreo/ficha_monitoreo/modal/subir-archivo-ficha-observada/subir-archivo-ficha-observada.component';
import { FichaOdenagedValidacionComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-odenaged-validacion/ficha-odenaged-validacion.component';
import { FichaOdenagedValidacionDocComponent } from '../../monitoreo/ficha_monitoreo/encuesta_ficha/ejecucion_ficha/ficha-odenaged-validacion-doc/ficha-odenaged-validacion-doc.component';

/*Service */
import { SecurityService } from 'src/app/services/security/security.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { SeguridadService } from 'src/app/services/seguridad/seguridad.service';
import { PlanTrabajoService } from 'src/app/services/plantrabajo/plantrabajo.service';
import { SimulacroService } from 'src/app/services/simulacro/simulacro.service';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatTreeModule } from '@angular/material/tree';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatTabsModule } from '@angular/material/tabs';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatStepperModule } from '@angular/material/stepper';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { DatePipe } from '@angular/common'
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogModule } from '@angular/material/dialog';
import { MatRadioModule } from '@angular/material/radio';
import { LoadingModalComponent } from '../../modals/loading/loading-modal/loading-modal.component';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MatBadgeModule } from '@angular/material/badge';
import { MonitoreoFilterPipe } from 'src/app/services/monitoreo/monitoreo.pipe';
import { MonitoreoSingleFilterPipe } from 'src/app/services/monitoreo/monitoreo.single.pipe';
import { MatExpansionModule } from '@angular/material/expansion';
import { ToastrModule } from 'ngx-toastr';
import { MatRippleModule } from '@angular/material/core';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { DistinctFilterPipe } from 'src/app/services/metas/pipe/metas.pipe';
import { MetasPlaFilterPipe } from 'src/app/services/metas/pipe/metasplan.pipe';
import { PreviewTrimestrePipe } from 'src/app/services/metas/pipe/metaspreviewtrime.pipe';
import { PreviewAnualPipe } from 'src/app/services/metas/pipe/metaspreviewanual.pipe';
import { PreviewActaPipe } from 'src/app/services/metas/pipe/metaspreviewacta.pipe';
import { HttpClientJsonpModule,HttpClientModule, JsonpInterceptor, JsonpClientBackend, HTTP_INTERCEPTORS } from '@angular/common/http';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ListaCotejoPipe } from 'src/app/services/monitoreo/listacojeto.pipe';
import { ClipboardModule } from '@angular/cdk/clipboard';
import { NgxFileDropModule } from 'ngx-file-drop';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatSnackBarModule } from '@angular/material/snack-bar';

@NgModule({
    declarations: [
        HomeViewComponentComponent,
        ListaFichaMonitoreoComponent,
        ListaInstitucionComponent,
        FichaLlenadoComponent,
        MetasFisicasComponent,
        DetalleMetasFisicasComponent,
        ActasIeComponent,
        RegistroActaComponent,
        LoadingModalComponent,
        PriorizacionKitsComponent,
        DistribucionKitsComponent,
        DistribucionKitsModalComponent,
        DistribucionKitsUgelModalComponent,
        ObservacionKitsModalComponent,
        DatosGeneralesModalComponent,
        CambioPasswordModalComponent,
        MonitoreoFilterPipe,
        MonitoreoSingleFilterPipe,
        DistinctFilterPipe,
        MetasPlaFilterPipe,
        PreviewTrimestrePipe,
        PreviewAnualPipe,
        PreviewActaPipe,
        ListaCotejoPipe,
        KitsIeComponent,
        KitsUgelComponent,
        FichaLlenadoModalComponent,
        ToastComponent,
        FichaAvanceComponent,
        ProgramacionMetasFisicasComponent,
        CampaniaMetasFisicasComponent,
        SeguridadMetasFisicasComponent,
        CapacitacionMetasFisicasComponent,
        ProgramadoCampaniaMetasFisicasComponent,
        ViewProgramacionEjecucionComponent,
        EjecutadoSeguridadMetasFisicasComponent,
        ModulosMetasFisicasComponent,
        AccionesTransversalesComponent,
        ListaInstitucionCerradoComponent,
        MetasFisicasKitsComponent,
        ConfirmacionComponent,
        PeriodoReporteComponent,
        ExportarReporteComponent,
        RevisionMetasComponent,
        ReporteInformeComponent,
        CogiredePlanesComponent,
        PriorizacionGeneralComponent,
        ListaPriorizacionComponent,
        BuscarDniComponent,
        GenericConfirmComponent,
        RevisionPriorizacionComponent,
        ExpiredComponent,
        ModulosFichaComponent,
        DocumentacionComponent,
        ListaCotejoComponent,
        ListaEncuestaComponent,
        ProgramacionEmssComponent,
        EjecucionEmssComponent,
        ReporteListaCotejoComponent,
        SincronizarMefComponent,
        FichaComponent,
        GeneralComponent,
        MetasComponent,
        PriorizacionComponent,
        FichaMantComponent,
        MetasMantComponent,
        MetasModalComponent,
        FichaModalComponent,
        UsuarioComponent,
        UsuarioMantComponent,
        DispositivoComponent,
        DispositivoActaModalComponent,
        DispositivoCommentModalComponent,
        AprobacionDispositivoComponent,
        AprobacionActaModalComponent,
        GenerateActaDispositivoComponent,
        DetailActaDispositivoComponent,
        AvanceDispositivoComponent,
        AprobacionComisionadoComponent,
        PlanDocumentoComponent,
        ListaInstitucionModalComponent,
        DashboardPriorizacionComponent,
        ProgramaPriorizacionComponent,
        ProgramaDispositivoComponent,
        ActaProgramacionComponent,
        ProgramadoGeneralComponent,
        CogPlanEjecucionComponent,
        DispositivoPlanoModalComponent,
        PlanoProgramacionComponent,
        PlanoProgramacionViewComponent,
        FichaDashboardComponent,
        SimulacroIeComponent,
        SimulacroReporteComponent,
        SimulacroReporteDreComponent,
        FichaEncuestaComponent,
        ValidacionPlanoComponent,
        AprobacionPlanoComponent,
        ConfirmFichaComponent,
        SessionTimerComponent,
        CapacitacionMetasFisicasViewComponent,
        CampaniaMetasFisicasViewComponent,
        EjecucionEmssViewComponent,
        FichaRegionValidacionComponent,
        FichaRegionValidacionDocComponent,
        AprobacionDocFichaComponent,
        FichaLevantamientoObsComponent,
        SubirArchivoFichaObservadaComponent,
        FichaOdenagedValidacionComponent,
        FichaOdenagedValidacionDocComponent
    ],
    imports:[
        BrowserModule,
        BrowserAnimationsModule,
        HomeRoutingModule,
        FormsModule,
        PlataformModule,
        ReactiveFormsModule,
        MatToolbarModule,
        MatIconModule,
        MatMenuModule,
        MatProgressSpinnerModule,
        MatButtonModule,
        MatSidenavModule,
        MatListModule,
        MatTreeModule,
        MatCardModule,
        MatProgressBarModule,
        MatChipsModule,
        MatTabsModule,
        MatPaginatorModule,
        MatFormFieldModule,
        MatTableModule,
        MatInputModule,
        MatSelectModule,
        MatStepperModule,
        MatGridListModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatButtonToggleModule,
        MatTooltipModule,
        MatCheckboxModule,
        MatDialogModule,
        MatRadioModule,
        MatBadgeModule,
        MatExpansionModule,
        MatRippleModule,
        MatAutocompleteModule,
        HttpClientJsonpModule,
        HttpClientModule,
        MatSlideToggleModule,
        ClipboardModule,
        NgxFileDropModule,
        DragDropModule,
        MatSnackBarModule,
        ToastrModule.forRoot(),
    ],
    providers:[
        SecurityService,
        MonitoreoService,
        ParametroService,
        MetasFisicasService,
        SeguridadService,
        PlanTrabajoService,
        SimulacroService,
        // MatPaginator,
        MatSort,
        MatDatepickerModule,
        MatNativeDateModule,
        {provide: MAT_DATE_LOCALE, useValue: 'es-ES'},
        DatePipe,
        ModalService,
        JsonpInterceptor,
        JsonpClientBackend
    ],
    bootstrap:[
        HomeViewComponentComponent
    ]
})
export class HomeModule { }