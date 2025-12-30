import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ItemSelectAnioViewModel } from '../../../viewmodels/item-select-anio.viewmodel';
import { ToastrService } from 'ngx-toastr';
import { ModalService } from 'src/app/services/modal/modal.service';
import { saveAs } from 'file-saver';

@Component({
    selector: 'app-programado-general',
    templateUrl: './programado-general.component.html',
    styleUrls: ['./programado-general.component.css']
})

export class ProgramadoGeneralComponent implements OnInit {
    loading : boolean = true;
    formularioId: Number;
    anios: ItemSelectAnioViewModel[] = [];
    selectedPeriodo: number = 0;
    listMetas : any = [];
    listPeriodos : any = [];

    constructor(private route: ActivatedRoute,
        private toastr: ToastrService,
        public modalService : ModalService,
        private router: Router,
        private metasFisicasService : MetasFisicasService
    ) {
        this.formularioId = 0;
        this.listMetas = [];
        this.listPeriodos = [];
    }

    ngOnInit(): void {
        this.route.params.subscribe(params =>{
            let formularioParms : string = String(params['formularioId']);
            this.formularioId = Number(formularioParms);
        });
        this.route.queryParamMap.subscribe(params => {
            const id = params.get('anio');
            if(id !== null) {
                this.selectedPeriodo = Number(id)
            }
        });
        // this.selectedPeriodo = new Date().getFullYear();
        this.cargarData();
    }

    cargarData() {
        this.metasFisicasService.listPeriodoAnual().subscribe(result => {
            if(result.length > 0) {
                this.anios = result;
                if(this.selectedPeriodo !== 0) {
                    this.listMetasProgramacion();
                }
              }
            this.loading = false;
        }, error => {
            this.loading = false;
        });
    }

    listMetasProgramacion() {
        this.router.navigate([], {
            relativeTo: this.route,
            queryParams: { anio: this.selectedPeriodo },
            queryParamsHandling: 'merge'
        });


        this.modalService.showModalLoader(true);
        let anio = this.anios.find(x => x.periodo === this.selectedPeriodo);
        let cperiodo_anio : number = anio === undefined ? 0 : anio?.cperiodo_anio;
        let periodo : number = anio === undefined ? 0 : anio?.periodo;
        this.metasFisicasService.listMetasProgramacion(cperiodo_anio, periodo).subscribe(result => {
            this.modalService.showModalLoader(false);
            if(result.codigo === 200) {
                this.listMetas = result.result;
                this.listPeriodos = result.resultPeriodo;
            } else {
                this.toastr.info(result.mensaje, 'Información');
            }
        }, error => {
            this.modalService.showModalLoader(false);
        });
    }
    editaProgramacion(event: Event ,cmap:number, metaavanceid : number, codactividad : string, flag_activo : number) {
        event.preventDefault();
        let url : string = "/#/programado-general/"+this.formularioId;
        switch (codactividad){
            case '0':
                this.router.navigate(['./detalle-metas-fisicas/',metaavanceid],{relativeTo:this.route, state: { valor: flag_activo, periodo: this.selectedPeriodo }});
              break;
            case '5005580':
                this.router.navigate(['./programacion-metas-fisicas/',metaavanceid],{relativeTo:this.route, state: { valor: flag_activo, periodo: this.selectedPeriodo }});
              break;
            case '5005581':
                this.router.navigate(['./programado-campania-metas-fisicas/',metaavanceid],{relativeTo:this.route, state: { valor: flag_activo, periodo: this.selectedPeriodo }});
              break;
            case '5005585':
                this.router.navigate(['./seguridad-metas-fisicas/',metaavanceid.toString()+"_"+cmap.toString()],{relativeTo:this.route, state: { valor: flag_activo, periodo: this.selectedPeriodo }});
              break;
            case '5005612':
                sessionStorage.setItem('valor', flag_activo.toString());
                sessionStorage.setItem('periodo', this.selectedPeriodo.toString());
                this.router.navigate(
                    ['./programacion-emss/', "796_IV TRIMESTRE"],
                    {
                      relativeTo: this.route
                    }
                );
                // this.router.navigate(['./programacion-emss/',"796_IV TRIMESTRE"],{relativeTo:this.route, state: { valor: flag_activo, periodo: this.selectedPeriodo }});
                break;
          }
      }
      downloadProgramacion() {
        this.modalService.showModalLoader(true);
        let anio = this.anios.find(x => x.periodo === this.selectedPeriodo);
        let cperiodo_anio : number = this.listPeriodos.length > 0 ? this.listPeriodos[0].cperiodo_trimestre : 0;
        let anio_curso = anio?.periodo ?? 0;
        this.metasFisicasService.downloadProgramacion(cperiodo_anio, anio_curso).subscribe((blob:Blob) => {
            this.modalService.showModalLoader(false);
            saveAs(blob,"ProgramaciónTrimestral.pdf");
        });
      }
}