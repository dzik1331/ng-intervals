import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {NgIntervalsComponent} from "../../projects/ng-intervals/src/lib/ng-intervals.component";
import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    NgIntervalsComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
