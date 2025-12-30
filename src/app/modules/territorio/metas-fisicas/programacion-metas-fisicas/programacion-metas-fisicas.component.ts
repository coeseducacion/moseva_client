import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HomeViewComponentComponent } from 'src/app/modules/home/home-view-component/home-view-component.component';
import { MetasFisicasService } from 'src/app/services/metas/fisicas/metas-fisicas.service';
import { FormControl, Validators, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Location } from '@angular/common';
import { SaveMetasFormacionanulRequest } from 'src/app/agents/territorio/request/save-metas-formacion-anual.request';
import { ModalService } from 'src/app/services/modal/modal.service';

@Component({
  selector: 'app-programacion-metas-fisicas',
  templateUrl: './programacion-metas-fisicas.component.html',
  styleUrls: ['./programacion-metas-fisicas.component.css']
})
export class ProgramacionMetasFisicasComponent implements OnInit {
  cmap : number;
  dreid : number;
  formularioId: Number;
  loading : boolean;
  tableMetasPorUgel : any;
  metasFormGroup : any;

  constructor(private route: ActivatedRoute,
    private homeViewComponentComponent:HomeViewComponentComponent,
    private metasFisicasService : MetasFisicasService,
    private toastr: ToastrService,
    public modalService : ModalService,
    private router: Router,
    private location: Location) {
    this.cmap = 0;
    this.dreid = 0;
    this.formularioId = 0;
    this.loading = true;
  }

  ngOnInit(): void {
    this.route.params.subscribe(params =>{
      let formularioParms : string = String(params['cmap']);
      if(formularioParms.split("_").length >= 1){
        this.cmap = Number(formularioParms.split("_")[0]);
        this.dreid = formularioParms.split("_")[1] == undefined ? 0 : Number(formularioParms.split("_")[1]);
      } else {
        this.cmap = 0;
        this.dreid = 0;
      }
    });
    this.formularioId = this.homeViewComponentComponent.formulario();
    this.metasFormGroup = new FormGroup({});
    this.cargarData();
  }

  cargarData() {
    let group : any ={};
    this.metasFisicasService.listUgel(this.cmap, this.dreid).subscribe(result => {
      this.tableMetasPorUgel = result;
      this.loading = false;
      result.forEach((element : any) => {
        let cantidad = element.dre_programado+element.ie_programado;
        group[element.metasavanceid.toString()+"_"+element.ugelid.toString()+'_dre'] = new FormControl({value:element.dre_programado,disabled:true},Validators.required);
        group[element.metasavanceid.toString()+"_"+element.ugelid.toString()+'_ie'] = new FormControl({value:element.ie_programado-element.director_programado,disabled:true},Validators.required);
        group[element.metasavanceid.toString()+"_"+element.ugelid.toString()+'_dir'] = new FormControl({value:element.director_programado,disabled:true},Validators.required);
      });
      this.metasFormGroup = new FormGroup(group);
    });
  }
  sumServidor() {
    return this.tableMetasPorUgel.reduce((total : any, item : any) => total + item.dre_programado, 0);
  }
  sumDirector() {
    return this.tableMetasPorUgel.reduce((total : any, item : any) => total + item.director_programado, 0);
  }
  sumDocente() {
    return this.tableMetasPorUgel.reduce((total : any, item : any) => total + item.ie_programado - item.director_programado, 0);
  }
  sumTotal() {
    return this.tableMetasPorUgel.reduce((total : any, item : any) => total + item.ie_programado + item.dre_programado, 0);
  }
  SaveRespuestas() {
    this.modalService.showModalLoader(true);
    let arrayValor : any = [];
    let arraynro_dre : any = [];
    let arraynro_ie : any = [];
    Object.entries(this.metasFormGroup.value).forEach(val=>{
      if(val[0].indexOf('_dre') !== -1) {
        let id_split =  val[0].split("_");
        let metasavancedetid = id_split[0];
        let ugelid = id_split[1];
        if(val[1] !== "" && val[1] !== null && val[1] !== 0) {
          arraynro_dre.push({
            ugelid: ugelid.toString(),
            metasavancedetid: metasavancedetid.toString(),
            valor : val[1]
          });
        } else {
          arraynro_dre.push({
            ugelid: ugelid.toString(),
            metasavancedetid: metasavancedetid.toString(),
            valor : 0
          });
        }
      }
      if(val[0].indexOf('_ie') !== -1) {
        let id_split =  val[0].split("_");
        let metasavancedetid = id_split[0];
        let ugelid = id_split[1];
        if(val[1] !== "" && val[1] !== null && val[1] !== 0) {
          arraynro_ie.push({
            ugelid: ugelid.toString(),
            metasavancedetid: metasavancedetid.toString(),
            valor : val[1]
          });
        } else {
          arraynro_ie.push({
            ugelid: ugelid.toString(),
            metasavancedetid: metasavancedetid.toString(),
            valor : 0
          });
        }        
      }      
    });
    let flag_error : boolean = false;
      arraynro_dre.forEach((element:any) => {
        let nro_ie =  arraynro_ie.filter((x:any)=>x.ugelid == element.ugelid);
        if(nro_ie.length !== 0) {
          arrayValor.push({
            metasavancedetid: element.metasavancedetid,
            ugelid: element.ugelid,
            nro_dre: element.valor,
            nro_ie: nro_ie[0].valor,
          });
        } else {
          arrayValor.push({
            metasavancedetid: element.metasavancedetid,
            ugelid: element.ugelid,
            nro_dre: element.valor,
            nro_ie: "0",
          });
        }
        
      });
      let request : SaveMetasFormacionanulRequest = {
        metasavanceid : this.cmap,
        arrayrpta: arrayValor,
      }
      this.metasFisicasService.saveMetaFormacionAnual(request).subscribe(result => {
        this.modalService.showModalLoader(false);
        if(result.code === 200) {
          if(result.result[0].codigo === 0) {
            this.toastr.info(result.result[0].mensaje, 'Error');
          } else {
            this.toastr.success('Se guardo correctamente!', 'Exitoso');
          }
        }
        this.cargarData();
      });
  }
  
  backForm(){
    this.location.back();
  }
}
