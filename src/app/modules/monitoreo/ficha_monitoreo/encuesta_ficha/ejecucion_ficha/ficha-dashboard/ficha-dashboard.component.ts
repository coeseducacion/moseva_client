import { Component, OnInit, Input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-ficha-dashboard',
  templateUrl: './ficha-dashboard.component.html',
  styleUrls: ['./ficha-dashboard.component.css']
})

export class FichaDashboardComponent implements OnInit {
    loading : boolean;
    cformulario:number;
    iframeHTML: SafeHtml;
    select_anio : boolean;

    constructor(private route: ActivatedRoute,
        private router: Router,
        private sanitizer: DomSanitizer)
    {
        this.loading = false;
        this.select_anio = false;
        this.cformulario = 0;
        const iframe = `<iframe title="25.04.08_BI_FichaSituacional (1)"
        width="100%"
        height="100%" 
        src="https://app.powerbi.com/view?r=eyJrIjoiZTc2ZDM2MDQtNDNkMS00NDYxLWEzOTgtYTJhNWMwMTY3NTE0IiwidCI6IjE3OWJkZGE4LWQ5NjQtNDNmZi1hZDNiLTY3NDE4NmEyZmEyOCIsImMiOjR9"
        frameborder="0"
        allowFullScreen="true">
        </iframe>`;
        this.iframeHTML = this.sanitizer.bypassSecurityTrustHtml(iframe);
    }
    ngOnInit(): void {
        this.route.params.subscribe(params =>{
            let formularioParms : string = String(params['formularioId']);
            this.cformulario = Number(formularioParms);
        });        
    }

    viewDashboard(event: Event) {
        event.preventDefault();
        this.select_anio = true;
    }

    backForm() {
        this.select_anio = false;
    }
}