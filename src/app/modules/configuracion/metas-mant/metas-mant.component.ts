import { Component, OnInit, ChangeDetectionStrategy, ViewChild } from '@angular/core';
import { Location } from '@angular/common';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { ConfirmacionComponent } from '../../territorio/modals/confirmacion/confirmacion.component';
import { MatDialog } from '@angular/material/dialog';
import { ModalService } from 'src/app/services/modal/modal.service';
import { ToastrService } from 'ngx-toastr';
import { GetParametroRequest } from 'src/app/agents/parametros/request/get-parametro.request';
import { ParametroService } from 'src/app/services/parametro/parametro.service';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatAccordion, MatExpansionPanel } from '@angular/material/expansion';


@Component({
  selector: 'app-metas-mant',
  templateUrl: './metas-mant.component.html',

  styleUrls: ['./metas-mant.component.css']
})


export class MetasMantComponent implements OnInit {
  periodoId : Number;
  cformulario : Number;
  loading : boolean = true;
  dataSource: MatTableDataSource<any>;
  dataSourceP: MatTableDataSource<any>;
  displayedColumns: string[] = ["opcion","trimestre","estado","secuencia","detalle"];
  detailColumns: string[] = ['dre', 'flag_activo'];
  listPeriodo : any = [];
  listPeriodoP : any = [];
  firstFormGroup : any;
  secondFormGroup : any;
  @ViewChild(MatAccordion) accordion!: MatAccordion;
  expandedElement: any | null = null;
  expandedElementP: any | null = null;

  constructor(private location: Location,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private parametroService : ParametroService,
    private metasService : MetasFisicasService,
    public dialog: MatDialog,
    public modalService : ModalService,
    private toastr: ToastrService,
    private router: Router
  ) {
    this.periodoId = 0;
    this.cformulario = 0;
    this.dataSource = new MatTableDataSource<any>();
    this.dataSourceP = new MatTableDataSource<any>();
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['periodoId']);
      this.periodoId = Number(formularioParms);
    });
    this.cargarData();
  }

  cargarData() {
    let parametro = new GetParametroRequest();
    parametro.parametros = "PERIOD,";
    this.parametroService.listParametros(parametro).subscribe(result => {
      this.listPeriodo = result.filter(x=>x.dtipo == "PERIOD" && x.estado == 1);
      this.listPeriodoP = result.filter(x=>x.dtipo == "PERIOD" && x.estado == 1).slice(0,1);
    });
    let cperiodo = this.periodoId;
    this.metasService.listPeriodoTrimestre(cperiodo).subscribe(result => {
      this.loading = false;
      this.dataSource = new MatTableDataSource<any>(result.filter((x:any)=>x.tipo_trimestre==2));
      this.dataSourceP = new MatTableDataSource<any>(result.filter((x:any)=>x.tipo_trimestre==1));
      this.cargaTemplate(result.filter((x:any)=>x.tipo_trimestre==2));
      this.cargaTemplateP(result.filter((x:any)=>x.tipo_trimestre==1));
    });
  }

  cargaTemplate(result : any) {
    let group : any ={};
    result.forEach((element:any) => {
      group[element.cperiodo_trimestral.toString()+'_trimestre']=new FormControl(element.descripcion);
      group[element.cperiodo_trimestral.toString()+'_secuencia']=new FormControl({value:element.secuencia, disabled: element.tipo_trimestre == 1 });
      group[element.cperiodo_trimestral.toString()+'_edit']=new FormControl(element.cperiodo_trimestral === 0 ? true : false);
    });
    this.firstFormGroup = new FormGroup(group);
  }
  cargaTemplateP(result : any) {
    let group : any ={};
    result.forEach((element:any) => {
      group[element.cperiodo_trimestral.toString()+'_trimestre']=new FormControl(element.descripcion);
      group[element.cperiodo_trimestral.toString()+'_secuencia']=new FormControl({value:element.secuencia, disabled: element.tipo_trimestre == 1 });
      group[element.cperiodo_trimestral.toString()+'_edit']=new FormControl(element.cperiodo_trimestral === 0 ? true : false);
    });
    this.secondFormGroup = new FormGroup(group);
  }

  openEstadoTrimestre(row : any) {
    let data : any = {};
    data.message = "¿Está seguro de " + (row.estado === 0 ? "aperturar": "cerrar") + " el periodo " + row.descripcion +"?";
    data.title = (row.estado === 0 ? "APERTURAR": "CERRAR") +" PERIODO TRIMESTRAL";
    const dialogRef = this.dialog.open(ConfirmacionComponent,{
        data: data
      });
      dialogRef.afterClosed().subscribe(result => {
        if(result) {
          row.estado = row.estado === 0 ? 1 : 0;
          this.savePeriodo(row);
        }
      })
  }

  UpdateStateProgramation(element : any, cperiodo_trimestral: number){
    let data : any = {};
    data.message = "¿Está seguro de " + (element.flag_activo? "cerrar": "aperturar") + " la " + element.dre +"?";
    data.title = (element.flag_activo? "CERRAR": "APERTURAR") +" LA DRE ";
    const dialogRef = this.dialog.open(ConfirmacionComponent,{
      data: data
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        element.flag_activo = element.flag_activo? 0 : 1;
        element.cperiodo_trimestral= cperiodo_trimestral;
        this.saveStateProgramationRegion(element);
      }
    })
  }

  saveStateProgramationRegion(element:any){
    let request : any = {};
    request.estado = element.estado;
    request.cperiodo_trimestral = element.cperiodo_trimestral;
    request.cdre = element.cdre;
    request.cperiodo = this.periodoId;
    this.modalService.showModalLoader(true);
    this.metasService.saveStateProgramationRegion(request).subscribe(result => {
      if(result.mensaje === "OK") {
        this.toastr.success('Se guardo correctamente!', 'Exitoso');
      } else {
        this.toastr.error(result.mensaje, 'Error');
        element.flag_activo=!element.flag_activo;
      }
      this.modalService.showModalLoader(false);
    }, error => {
      this.toastr.error(error, 'Error');
      this.modalService.showModalLoader(false);
    });
  }

  updateStateRegion(element : any, cperiodo_trimestral: number){
    let data : any = {};
    data.message = "¿Está seguro de " + (element.flag_activo? "cerrar": "aperturar") + " la " + element.dre +"?";
    data.title = (element.flag_activo? "CERRAR": "APERTURAR") +" LA DRE ";
    const dialogRef = this.dialog.open(ConfirmacionComponent,{
      data: data
    });
    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        element.flag_activo = element.flag_activo? 0 : 1;
        element.cperiodo_trimestral= cperiodo_trimestral;
        this.saveStateRegion(element);
      }
    })
  }

  validateListTrimestre(row : any, descripcion : string) : boolean {
    let disabled : number = 0;
    Object.entries(this.firstFormGroup.value).forEach(val=>{
      if(disabled === 0) {
        let cperiodo : number = Number(val[0].split("_")[0]);
        if(val[0].indexOf('_trimestre') !== -1) {
          if(cperiodo === row.cperiodo_trimestral) {
            if(descripcion === val[1]) {
              disabled++;
            }
            
          }
        }
      }      
    });
    return disabled > 0 ? false : true;
  }

  cancelPeriodo(row : any) {
    this.cargarData();
  }

  savePeriodo(row : any) {
    let request : any = {};
    request.opc = row.cperiodo_trimestral === 0 ? "I" : "U";
    request.cperiodo_trimestral = row.cperiodo_trimestral;
    request.cperiodo = this.periodoId;
    request.descripcion = row.descripcion;
    request.estado = row.estado;
    request.secuencia = row.secuencia;
    request.tipo_trimestre = row.tipo_trimestre;
    this.modalService.showModalLoader(true);
    this.metasService.savePeriodoTrimestre(request).subscribe(result => {
      if(result.mensaje === "OK") {
        this.toastr.success('Se guardo correctamente!', 'Exitoso');
        this.dataSource = new MatTableDataSource<any>();
        this.dataSourceP = new MatTableDataSource<any>();
      } else {
        this.toastr.error(result.mensaje, 'Error');
      }
      this.cargarData();
      this.modalService.showModalLoader(false);
    }, error => {
      this.toastr.error(error, 'Error');
      this.modalService.showModalLoader(false);
    });
  }

  saveStateRegion(element:any){
    let request : any = {};
    request.flag_activo = element.flag_activo;
    request.cperiodo_trimestral = element.cperiodo_trimestral;
    request.cdre = element.cdre;
    request.cperiodo = this.periodoId;
    this.modalService.showModalLoader(true);
    this.metasService.saveStateRegionTrimestre(request).subscribe(result => {
      if(result.mensaje === "OK") {
        this.toastr.success('Se guardo correctamente!', 'Exitoso');
      } else {
        this.toastr.error(result.mensaje, 'Error');
        element.flag_activo=!element.flag_activo;
      }
      this.modalService.showModalLoader(false);
    }, error => {
      this.toastr.error(error, 'Error');
      this.modalService.showModalLoader(false);
    });
  }

  saveNewPeriodoP(row : any) {
    row.descripcion = this.secondFormGroup.get(row.cperiodo_trimestral.toString()+'_trimestre').value;
    row.secuencia = this.secondFormGroup.get(row.cperiodo_trimestral.toString()+'_secuencia').value;
    let validate : any = this.validateEdit(this.secondFormGroup.value, row, this.listPeriodoP.length);
    if(validate.code === 0) {
      this.savePeriodo(row);
    } else {
      this.toastr.error(validate.message, 'Error');
    }
    
  }

  saveNewPeriodo(row : any) {
    row.descripcion = this.firstFormGroup.get(row.cperiodo_trimestral.toString()+'_trimestre').value;
    row.secuencia = this.firstFormGroup.get(row.cperiodo_trimestral.toString()+'_secuencia').value;
    let validate : any = this.validateEdit(this.firstFormGroup.value, row, this.listPeriodo.length);
    if(validate.code === 0) {
      this.savePeriodo(row);
    } else {
      this.toastr.error(validate.message, 'Error');
    }
  }

  validateEdit(listDate : any, row : any, cantidad : number) : any {
    let validateListTrimestre : any = [];
    let validateListSecuencia : any = [];
    let validate : number = 0;
    let message : string = "";
    Object.entries(listDate).forEach(val => {
      if(val[0].indexOf('_trimestre') !== -1) {
        if(!validateListTrimestre.includes(val[1])) {
          validateListTrimestre.push(val[1]);
        } else {
          validate = 1;
        }
      }
      if(val[0].indexOf('_secuencia') !== -1) {
        if(!validateListSecuencia.includes(Number(val[1]))) {
          validateListSecuencia.push(Number(val[1]));
        } else {
          validate = 5;
        }
      }
    });
    if(row.descripcion == null || row.descripcion.length == 0 || row.descripcion =="") {
      validate = 2;
    }
    if(row.secuencia > cantidad) {
      validate = 3;
    }
    if(row.secuencia === 0) {
      validate = 4;
    }
    // if(listDate.value.find( (x:any) => x.secuencia == row.secuencia).length > 0 ) {
    //   validate = 5;
    // }
    if(validate == 1) {
      message ="Existe ya el trimestre registrado"
    }
    else if (validate == 2) {
      message = "Error, necesita ingresar un trimestre";
    }
    else if (validate == 3) {
      message = "La secuencia no puede ser mayor a la cantidad de trimestres";
    }
    else if (validate == 4) {
      message = "La secuencia no puede ser 0";
    }
    else if (validate == 5) {
      message = "La secuencia no se puede repetir";
    }
    let result : any = {
      code : validate,
      message : message
    }
    return result;
  }

  newTrimestre() {
    let datanew : any = {
      "cperiodo_trimestral" : 0,
      "descripcion" : "",
      "estado" : 0,
      "secuencia" : 0,
      "tipo_trimestre" : 2,
      };
    const data = this.dataSource.data;
    data.push(datanew);
    this.dataSource = new MatTableDataSource<any>(data);
    this.cargaTemplate(data);
  }
  newTrimestreP() {
    let datanew : any = {
      "cperiodo_trimestral" : 0,
      "descripcion" : "",
      "estado" : 0,
      "secuencia" : 1,
      "tipo_trimestre" : 1,
      };
    const data = this.dataSourceP.data;
    data.push(datanew);
    this.dataSourceP = new MatTableDataSource<any>(data);
    this.cargaTemplateP(data);
  }

  editPeriodo(row : any) {
    let validate = 0;
    Object.entries(this.firstFormGroup.value).forEach(val=>{
      if(val[0].indexOf('_edit') !== -1) {
        validate = validate + (val[1] === true ? 1 : 0);
      }
    });
    if(validate === 0) {
      this.firstFormGroup.get(row.cperiodo_trimestral.toString()+'_edit').value = this.firstFormGroup.get(row.cperiodo_trimestral.toString()+'_edit').value === true ? false : true;
    } else {
      this.toastr.error("Existe otro registro modificandose", 'Error');      
    }
    
  }

  viewDetailTrimestre(row : any){
    this.expandedElement = this.expandedElement === row ? null : row;
    this.expandedElementP = this.expandedElementP === row ? null : row;
  }

  toggleRow(row: any) {
    this.expandedElement = this.expandedElement === row ? null : row;
  }

  toggleRowP(row: any) {
    this.expandedElementP = this.expandedElementP === row ? null : row;
  }

  backForm() {
    this.location.back();
  }

}
