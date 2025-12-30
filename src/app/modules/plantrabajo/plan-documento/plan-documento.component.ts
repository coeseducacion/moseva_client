import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
import { PlanTrabajoService } from 'src/app/services/plantrabajo/plantrabajo.service';
import { NgxFileDropEntry, FileSystemFileEntry, FileSystemDirectoryEntry } from 'ngx-file-drop';

@Component({
  selector: 'app-plan-documento',
  templateUrl: './plan-documento.component.html',
  styleUrls: ['./plan-documento.component.css']
})
export class PlanDocumentoComponent implements OnInit {
  formularioId: Number;
  loading = true;
  selectPrio : Number = 0;
  listPriorizacion : any[];
  listArchivo : any[];
  listActa : any[];
  listAsistencia : any[];
  fileDocument : any;
  step : number;
  stepPlan : number;

  constructor(private route: ActivatedRoute,
    private plantrabajoService : PlanTrabajoService,
    private monitoreoService : MonitoreoService,
    public modalService : ModalService,
    private toastr: ToastrService
  ) {
    this.formularioId = 0;
    this.listPriorizacion = [];
    this.listArchivo = [];
    this.listActa = [];
    this.listAsistencia = [];
    this.step = 1;
    this.stepPlan = 1;
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['formularioId']);
      this.formularioId = Number(formularioParms);
    });
    this.cargarData();
  }
  cargarData() {
    this.monitoreoService.listAllPriorizacion().subscribe(result => {
      this.loading = false;
      this.listPriorizacion = result;
    });
  }
  searchArchivo() {
    this.modalService.showModalLoader(true);
    this.plantrabajoService.listArchivo(this.selectPrio).subscribe(result => {
      if(result.codigo === 200) {
        this.listArchivo = result.result.filter((x:any)=>x.tipo_archivo === "PLAN ANUAL");
        this.listActa = result.result.filter((x:any)=>x.tipo_archivo === "ACTA");
        this.listAsistencia = result.result.filter((x:any)=>x.tipo_archivo === "ASISTENCIA");
      } else if(result.codigo === 204) {
        this.toastr.info("Sin Información", 'Info');
        this.listArchivo = [];
        this.listActa = [];
        this.listAsistencia = [];
      } else {
        this.toastr.error(result.mensaje, 'Error');
        this.listArchivo = [];
        this.listActa = [];
        this.listAsistencia = [];
      }
      this.modalService.showModalLoader(false);
    }, error => {
      this.listArchivo = [];
      this.listActa = [];
      this.listAsistencia = [];
      this.modalService.showModalLoader(false);
      this.toastr.error("Error al cargar los valores", 'Error');
    });
  }
  saveFile(tipo_archivo : string) {
    this.modalService.showModalLoader(true);
    let request =  {
      "cpriorizacion_configuracion" : this.selectPrio,
      "cplan_trabajo" : this.setArrayFile(tipo_archivo),
      "anio" : this.listPriorizacion.find(option=>option.cpriorizacion === this.selectPrio)?.periodo,
      "tipo_archivo": tipo_archivo,
      "nombre_archivo" : "",
      "url_archivo" : ""
    }
    const formData = new FormData();
    let fileUpload = <File>this.fileDocument.file;
    formData.append('file',fileUpload,fileUpload.name);
    formData.append('arrayval',JSON.stringify(request));
    this.plantrabajoService.mantArchivo(formData).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.codigo === 200) {
        this.toastr.success(result.mensaje, 'Exitoso');
      } else {
        this.toastr.error(result.mensaje, 'Error');
      }
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }
  setArrayFile(tipo_archivo : string) : number {
    let cplan : number = 0;
    if(tipo_archivo === 'PLAN ANUAL') {
      cplan = this.listArchivo.length === 0 ? 0 : this.listArchivo[0].cplan_archivo;
    }
    if(tipo_archivo === 'ACTA') {
      cplan = this.listActa.length === 0 ? 0 : this.listActa[0].cplan_archivo;
    }
    if(tipo_archivo === 'ASISTENCIA') {
      cplan = this.listAsistencia.length === 0 ? 0 : this.listAsistencia[0].cplan_archivo;
    }
    return cplan;
  }
  mantActa() {
    this.modalService.showModalLoader(true);
    let request =  {
      "cpriorizacion_configuracion" : this.selectPrio,
      "cplan_trabajo" : (this.listArchivo,length === 0 ? 0 : this.listArchivo[0].cplan_archivo),
      "anio" : this.listPriorizacion.find(option=>option.cpriorizacion === this.selectPrio)?.periodo,
      "tipo_archivo": "ACTA",
      "nombre_archivo" : "",
      "url_archivo" : ""
    }
    const formData = new FormData();
    let fileUpload = <File>this.fileDocument.file;
    formData.append('file',fileUpload,fileUpload.name);
    formData.append('arrayval',JSON.stringify(request));
    this.plantrabajoService.mantArchivo(formData).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.codigo === 200) {
        this.toastr.success(result.mensaje, 'Exitoso');
      } else {
        this.toastr.error(result.mensaje, 'Error');
      }
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }
  mantAsistencia() {
    this.modalService.showModalLoader(true);
    let request =  {
      "cpriorizacion_configuracion" : this.selectPrio,
      "cplan_trabajo" : (this.listArchivo,length === 0 ? 0 : this.listArchivo[0].cplan_archivo),
      "anio" : this.listPriorizacion.find(option=>option.cpriorizacion === this.selectPrio)?.periodo,
      "tipo_archivo": "ASISTENCIA",
      "nombre_archivo" : "",
      "url_archivo" : ""
    }
    const formData = new FormData();
    let fileUpload = <File>this.fileDocument.file;
    formData.append('file',fileUpload,fileUpload.name);
    formData.append('arrayval',JSON.stringify(request));
    this.plantrabajoService.mantArchivo(formData).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.codigo === 200) {
        this.toastr.success(result.mensaje, 'Exitoso');
      } else {
        this.toastr.error(result.mensaje, 'Error');
      }
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }

  setStep(index: number) {
    this.step = index;
  }

  setStepPlan(index: number) {
    this.stepPlan = index;
  }

  dropped(files: NgxFileDropEntry[], tipo_archivo : string) {
    for (const droppedFile of files) {
      if (droppedFile.fileEntry.isFile) {
        const fileEntry = droppedFile.fileEntry as FileSystemFileEntry;
        fileEntry.file((file: File) => {
          if(file.type === "application/pdf")
          {
            if(tipo_archivo === 'PLAN ANUAL') {
              this.listArchivo.push({
                "cplan_archivo" : 0,
                "cprioizacion_configuracion" : this.selectPrio,
                "nombre_archivo" : file.name,
                "url_archivo" : ""
              });
            }
            if(tipo_archivo === 'ACTA') {
              this.listActa.push({
                "cplan_archivo" : 0,
                "cprioizacion_configuracion" : this.selectPrio,
                "nombre_archivo" : file.name,
                "url_archivo" : ""
              });
            }
            if(tipo_archivo === 'ASISTENCIA') {
              this.listArchivo.push({
                "cplan_archivo" : 0,
                "cprioizacion_configuracion" : this.selectPrio,
                "nombre_archivo" : file.name,
                "url_archivo" : ""
              });
            }
            this.fileDocument = {
              name : file.name,
              file : file,
              opc : ""
            };
          }
          else
          {
            this.toastr.info("Se admite unicamente archivo PDF", 'Información');
          }
        });
      }
      else
      {
        const fileEntry = droppedFile.fileEntry as FileSystemDirectoryEntry;
      }
    }
  }
  fileOver(event : any){
  }

  fileLeave(event : any){
  }
}
