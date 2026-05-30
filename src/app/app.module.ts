import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StdDahsboardComponent } from './shared/components/std-dahsboard/std-dahsboard.component';
import { StdFormComponent } from './shared/components/std-form/std-form.component';
import { StdTableComponent } from './shared/components/std-table/std-table.component';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { GetConfirmComponent } from './shared/components/std-table/get-confirm/get-confirm.component';

@NgModule({
  declarations: [
    AppComponent,
    StdDahsboardComponent,
    StdFormComponent,
    StdTableComponent,
    GetConfirmComponent,
    
   
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
     MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatDialogModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
