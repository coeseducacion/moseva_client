import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { ToastrService } from 'ngx-toastr';
import { ModalService } from 'src/app/services/modal/modal.service';
import { MonitoreoService } from 'src/app/services/monitoreo/monitoreo.service';
export interface ItemTableReniec {
  nombres: string;
  apellido_paterno: string;
  apellido_materno: string;
}
@Component({
  selector: 'app-buscar-dni',
  templateUrl: './buscar-dni.component.html',
  styleUrls: ['./buscar-dni.component.css']
})
export class BuscarDniComponent implements OnInit {
  selectBusqueda : any;
  DirDNI : string;
  nombres : string;
  apell_pat : string;
  apell_mat : string;
  nomb_comp : string;
  blockText : boolean;
  displayedColumnSearch: string[] = [
    'opcionedit',
    'nombres',
    'paterno',
    'materno'
  ];
  dataSourceSearch: MatTableDataSource<ItemTableReniec>;

  constructor(public dialogRef: MatDialogRef<BuscarDniComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private monitoreoService : MonitoreoService,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef,
    public modalService : ModalService) {
    this.DirDNI = "";
    this.nombres = "";
    this.apell_pat = "";
    this.apell_mat = "";
    this.nomb_comp = "";
    this.blockText = true;
    this.dataSourceSearch = new MatTableDataSource<ItemTableReniec>();
  }

  ngOnInit(): void {
    if(this.data.director !== "" || this.data.director.length !== 0) {
      this.nombres = this.data.director;
      this.setNameSplit(this.data.director);
      this.DirDNI = this.data.dni_director;
      if(this.DirDNI.length === 8) {
        this.searchNexus(true);
      }
    }
  }

  setNameSplit(nameDir : string) {
    const name = nameDir.split(" ");
      this.apell_pat = name[0].replace(/-/g, ' ');
      this.apell_mat = name[1].replace(/-/g, ' ');
      this.nomb_comp = "";
      for(var i = 2; i < name.length; i++) {
        this.nomb_comp += (this.nomb_comp==""? "" : " ") + name[i];
      }
  }

  setCleanName() {
    this.apell_pat = "";
    this.apell_mat = "";
    this.nomb_comp = "";
  }

  insertDatosDirector(event : any) {
    var contar_numeros = this.DirDNI.replace(/[^0-9]/g,"").length;
    if(this.DirDNI.length !== 8){
      this.toastr.info("El DNI debe contar con 8 digitos", 'Info');
      event.preventDefault();
      return;
    } else if(contar_numeros != 8){
      this.toastr.info("El DNI debe ser numero", 'Info');
      event.preventDefault();
      return;
    }
    if(this.validateName() && this.validateDni()) {
      // this.data.director = this.nombres;
      this.data.director = this.setNameFull();
      this.data.dni_director = this.DirDNI;
      this.dialogRef.close(this.data);
    } else {
      this.toastr.info("Debe registrar todos los campos", 'Info');
      event.preventDefault();
      return;
    }

    // if(this.nombres != "" && this.DirDNI != "" && this.DirDNI.trim().length === 8 && contar_numeros == 8) {
    //   this.data.director = this.nombres;
    //   this.data.dni_director = this.DirDNI;
    //   this.dialogRef.close(this.data);
    // } else {
    //   this.toastr.info("Debe registrar todos los campos", 'Info');
    //   event.preventDefault();
    //   return;
    // }
  }

  busquedaNombre() {
    this.modalService.showModalLoader(true);
    let request : string = "";
    if(this.DirDNI === "" || this.DirDNI.length == 0) {
      this.modalService.showModalLoader(false);
      return;
    }
    request = this.DirDNI;
    this.monitoreoService.busquedaDNI(request).subscribe(result => {
      this.modalService.showModalLoader(false);
      if(result.success) {
        let dataSearch = [];
        let object = result.data;
        dataSearch.push(object);

        this.dataSourceSearch = new MatTableDataSource<ItemTableReniec>(dataSearch);
      }
    }, error => {
      this.modalService.showModalLoader(false);
    });
  }

  searchNexus(flag : boolean) {
    if(this.DirDNI.length !== 0 || this.DirDNI !== "") {
      this.modalService.showModalLoader(true);
      this.monitoreoService.busquedaDNI(this.DirDNI).subscribe(result => {
        this.modalService.showModalLoader(false);
        if(result.code === 200) {
          this.nombres = result.data.nombre_completo;
          this.setNameSplit(result.data.nombre_completo);
          this.blockText = true;

          this.cdr.detectChanges();  // <-- Manually check for changes
          /*
          let dataSearch = [];
          let object = result.data;
          dataSearch.push(object);
          this.dataSourceSearch = new MatTableDataSource<ItemTableReniec>(dataSearch);
          */
        } else if(result.code === 204) {
          if(flag) {
            this.blockText = false;
          } else {
            this.nombres = "";
            this.setCleanName();
            this.blockText = false;
            this.toastr.info("No se encuentra el DNI del director en nuestra base de datos", 'Info');
          }

          // Trigger change detection manually after updating blockText
          this.cdr.detectChanges();  // <-- Manually check for changes
        }
      }, error => {
        this.modalService.showModalLoader(false);
      });  
    }
  }

  onKeyUpTop(event : any) {
    if((event.target as HTMLInputElement).value.length === 8) {
      this.searchNexus(false);
    }
  }

  onKeyPress(event: KeyboardEvent): boolean {
    const charCode = event.charCode || event.keyCode;
    // Permitir solo los números (0-9)
    if (charCode >= 48 && charCode <= 57) {
      return true;
    }
    return false;  // Evitar otras teclas
  }

  validateName() : boolean {
    return this.apell_pat != "" && this.apell_mat != "" && this.nomb_comp != "";
  }

  validateDni() {
    const contar_numeros = this.DirDNI.replace(/[^0-9]/g,"").length;
    return this.DirDNI != "" && this.DirDNI.trim().length === 8 && contar_numeros == 8;
  }

  setNameFull() {
    return this.apell_pat.toUpperCase().replace(/\s+/g, '-') + " " + this.apell_mat.toUpperCase().replace(/\s+/g, '-') + " " + this.nomb_comp.toUpperCase();
  }

  onKeyNamePress(event: any) {
    let valor = event.target.value;

    // Permitir solo letras (con tildes y ñ), sin espacios
    valor = valor.replace(/[^a-zA-ZñÑáéíóúÁÉÍÓÚ\s]/g, '');

    // Convertir a mayúsculas
    event.target.value = valor.toUpperCase();
  }

  onKeyNameSpacePress(event: any) {
    let valor = event.target.value;
  
    // Permitir letras con o sin tilde, ñ, Ñ y espacios
    valor = valor.replace(/[^a-zA-ZñÑáéíóúÁÉÍÓÚ ]/g, '');
  
    // Convertir a mayúsculas
    event.target.value = valor.toUpperCase();
  }

  onPaste(event: ClipboardEvent): void {
    event.preventDefault();  // Prevenir el pegado
  }

}
