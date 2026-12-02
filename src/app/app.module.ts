import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StdDashboardComponent } from './components/std-dashboard/std-dashboard.component';
import { StdFormComponent } from './components/std-form/std-form.component';
import { StdTableComponent } from './components/std-table/std-table.component';
import { MaterialModule } from './modules/module';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { GetConfirmforDeleteComponent } from './components/get-confirmfor-delete/get-confirmfor-delete.component';


@NgModule({
  declarations: [
    AppComponent,
    StdDashboardComponent,
    StdFormComponent,
    StdTableComponent,
    GetConfirmforDeleteComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule,
    FormsModule,
    MatDialogModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
