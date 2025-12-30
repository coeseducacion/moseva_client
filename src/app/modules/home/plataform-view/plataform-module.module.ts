import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { PlataformViewComponent } from './plataform-view.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { PlataformService } from 'src/app/services/plataform/plataform.service';
import { PlataformAdapter } from 'src/app/adapters/plataform/plataform.adapter';
/*Material */
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';


@NgModule({
    declarations: [
        PlataformViewComponent,
    ],
    imports: [
        BrowserModule,
        FormsModule,
        ReactiveFormsModule,
        MatCardModule,
        MatButtonModule,
        MatProgressBarModule,
        MatSidenavModule,
        MatGridListModule,
        MatIconModule
    ],
    providers: [
        PlataformService,
        PlataformAdapter
    ],
    exports:[
        PlataformViewComponent
    ]
})

export class PlataformModule { }