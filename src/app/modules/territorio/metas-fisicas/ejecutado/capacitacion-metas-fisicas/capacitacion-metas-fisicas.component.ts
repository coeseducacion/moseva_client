import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { Location } from '@angular/common';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ItemTableFormacionViewModel } from '../../../viewmodels/item-table-formacion.viewmodel';
import { ModalService } from 'src/app/services/modal/modal.service';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-capacitacion-metas-fisicas',
  templateUrl: './capacitacion-metas-fisicas.component.html',
  styleUrls: ['./capacitacion-metas-fisicas.component.css']
})
export class CapacitacionMetasFisicasComponent implements OnInit {
  cmap : number;
  metaavanceid : number;
  dreid : number;
  formularioId: Number;
  loading : boolean;
  tblFormacion : ItemTableFormacionViewModel[];
  totalProgramado : number;
  programadoDre : number;
  programadoIE : number;
  totalEjecutado : number;
  ejecutadoDre : number;
  ejecutadoIE : number;

  constructor(private route: ActivatedRoute,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private toastr: ToastrService,
    public modalService : ModalService,
    private metasFisicasService : MetasFisicasService,
    private router: Router,
    private location: Location) {
    this.metaavanceid = 0;
    this.cmap = 0;
    this.dreid = 0;
    this.formularioId = 0;
    this.loading = true;
    this.tblFormacion = [];
    this.totalProgramado = 0;
    this.programadoDre = 0;
    this.programadoIE = 0;
    this.totalEjecutado = 0;
    this.ejecutadoDre = 0;
    this.ejecutadoIE = 0;
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['cmap']);
      if(formularioParms.split("_").length>1) {
        this.metaavanceid = Number(formularioParms.split("_")[0]);
        this.cmap = Number(formularioParms.split("_")[1]);
        this.dreid = formularioParms.split("_")[2] == undefined ? 0 : Number(formularioParms.split("_")[2]);
      }
    });
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.cargarData();
  }
  cargarData() {
    let request : any = {
      metaavanceid : this.metaavanceid,
      metaperiodoid : this.cmap
    }
    this.metasFisicasService.listFormacionEjecucion(request).subscribe(result => {
      this.loading = false;
      this.totalProgramado = 0;
      this.programadoDre = 0;
      this.programadoIE = 0;
      this.totalEjecutado = 0;
      this.ejecutadoDre = 0;
      this.ejecutadoIE = 0;
      if(result.length > 0) {
        this.tblFormacion = result;
        result.forEach(item=>{
          this.totalProgramado+=item.programado_anual_dregre+item.programado_anual_ie;
          this.programadoDre+=item.programado_anual_dregre;
          this.programadoIE+=item.programado_anual_ie;
          this.totalEjecutado+=item.ejecutado_trimestral_dre+item.ejecutado_trimestral_ie;
          this.ejecutadoDre+=item.ejecutado_trimestral_dre;
          this.ejecutadoIE+=item.ejecutado_trimestral_ie;
        })
      }
    });
  }

  onFileDre(event : any, tipo : number) {
    this.modalService.showModalLoader(true);
    if(event.target.files.length > 0) {
      let file = event.target.files[0] ?? null;
      // if(file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" || file.type === "application/vnd.ms-excel.sheet.macroenabled.12") {
      //   const formData = new FormData();
      //   let fileUpload = <File>file;
      //   formData.append('file',fileUpload,fileUpload.name);
      //   formData.append('metasid',this.metaavanceid.toString());
      //   formData.append('avanceperiodoid',this.cmap.toString());
      //   formData.append('dreid',this.dreid.toString());
      //   this.metasFisicasService.uploadFormacionDre(formData).subscribe(result => {
      //     if(result.code == 200) {
      //       if(result.result.arrayrpta.length > 0) {
      //         let request = {
      //           codigo : 0,
      //           mensaje : "",
      //           arrayrpta : result.result.arrayrpta
      //         }
      //         this.metasFisicasService.downlodadErrorDre(request).subscribe((blob:Blob) => {
      //           this.modalService.showModalLoader(false);
      //           saveAs(blob,"Incorrectos");
      //         });
      //         this.toastr.info('Se subio pero se encontraron inconsistencias!', 'Informacion');
      //       } else {
      //         this.modalService.showModalLoader(false);
      //         this.toastr.success('Se guardo correctamente!', 'Exitoso');
      //       }
      //       this.cargarData();
      //     } else {
      //       this.toastr.info(result.message, 'Error');
      //     }
      //   });
      // } else {
      //   this.modalService.showModalLoader(false);
      //   this.toastr.info("Se admite solamente documentos excel", 'Info');
      //   return;
      // }

      const formData = new FormData();
        let fileUpload = <File>file;
        formData.append('file',fileUpload,fileUpload.name);
        formData.append('metasid',this.metaavanceid.toString());
        formData.append('avanceperiodoid',this.cmap.toString());
        formData.append('dreid',this.dreid.toString());
        this.metasFisicasService.uploadFormacionDre(formData).subscribe(result => {
          if(result.code == 200) {
            if(result.result.arrayrpta.length > 0) {
              let request = {
                codigo : 0,
                mensaje : "",
                arrayrpta : result.result.arrayrpta
              }
              this.metasFisicasService.downlodadErrorDre(request).subscribe((blob:Blob) => {
                this.modalService.showModalLoader(false);
                saveAs(blob,"Incorrectos");
              });
              this.toastr.info('Se subio pero se encontraron inconsistencias!', 'Informacion');
            } else {
              this.modalService.showModalLoader(false);
              this.toastr.success('Se guardo correctamente!', 'Exitoso');
            }
            this.cargarData();
          } else {
            this.toastr.info(result.message, 'Error');
          }
        });
      
    } else {
      this.modalService.showModalLoader(false);
    }
  }
  onFileIe(event : any, tipo : number) {
    this.modalService.showModalLoader(true);
    if(event.target.files.length > 0) {
      let file = event.target.files[0] ?? null;
      // if(file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" || file.type === "application/vnd.ms-excel.sheet.macroenabled.12") {
      //   const formData = new FormData();
      //   let fileUpload = <File>file;
      //   formData.append('file',fileUpload,fileUpload.name);
      //   formData.append('metasid',this.metaavanceid.toString());
      //   formData.append('avanceperiodoid',this.cmap.toString());
      //   formData.append('dreid',this.dreid.toString());
      //   this.metasFisicasService.uploadFormacionIe(formData).subscribe(result => {
      //     if(result.code == 200) {
      //       if(result.result.arrayrpta.length > 0) {
      //         let request = {
      //           codigo : 0,
      //           mensaje : "",
      //           arrayrpta : result.result.arrayrpta
      //         }
      //         this.metasFisicasService.downlodadErrorIE(request).subscribe((blob:Blob) => {
      //           this.modalService.showModalLoader(false);
      //           saveAs(blob,"Incorrectos");
      //         });
      //         this.toastr.info('Se subio pero se encontraron inconsistencias!', 'Informacion');
      //       } else {
      //         this.modalService.showModalLoader(false);
      //         this.toastr.success('Se guardo correctamente!', 'Exitoso');
      //       }
      //       this.cargarData();
      //     } else {
      //       this.modalService.showModalLoader(false);
      //       this.toastr.info(result.message, 'Error');
      //     }
      //   });
      // } else {
      //   this.modalService.showModalLoader(false);
      //   this.toastr.info("Se admite solamente documentos excel", 'Info');
      //   return;
      // }
      const formData = new FormData();
        let fileUpload = <File>file;
        formData.append('file',fileUpload,fileUpload.name);
        formData.append('metasid',this.metaavanceid.toString());
        formData.append('avanceperiodoid',this.cmap.toString());
        formData.append('dreid',this.dreid.toString());
        this.metasFisicasService.uploadFormacionIe(formData).subscribe(result => {
          if(result.code == 200) {
            if(result.result.arrayrpta.length > 0) {
              let request = {
                codigo : 0,
                mensaje : "",
                arrayrpta : result.result.arrayrpta
              }
              this.metasFisicasService.downlodadErrorIE(request).subscribe((blob:Blob) => {
                this.modalService.showModalLoader(false);
                saveAs(blob,"Incorrectos");
              });
              this.toastr.info('Se subio pero se encontraron inconsistencias!', 'Informacion');
            } else {
              this.modalService.showModalLoader(false);
              this.toastr.success('Se guardo correctamente!', 'Exitoso');
            }
            this.cargarData();
          } else {
            this.modalService.showModalLoader(false);
            this.toastr.info(result.message, 'Error');
          }
        });
    } else {
      this.modalService.showModalLoader(false);
    }
  }

  downloadFile(fileUrl : any) {
      // Crear un elemento <a> temporal
      const link = document.createElement('a');
      link.href = fileUrl;
      link.download = '';
      link.target = '_blank';
      
      // Simular clic en el enlace
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  }
  backForm() {
    this.location.back();
  }

}
