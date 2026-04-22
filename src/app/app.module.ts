import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MasterPageComponent } from './components/master-page/master-page.component';
import { InvitationTemplate01Component } from './components/invitation-template01/invitation-template01.component';
import { InvitationTemplate02Component } from './components/invitation-template02/invitation-template02.component';
import { InvitationTemplate03Component } from './components/invitation-template03/invitation-template03.component';
import { InvitationTemplate04Component } from './components/invitation-template04/invitation-template04.component';
import { InvitationTemplate05Component } from './components/invitation-template05/invitation-template05.component';
import { ToLegacyPipe } from './pipes/to-legacy.pipe';
import { InvitationTemplate06Component } from './components/invitation-template06/invitation-template06.component';
import { InvitationTemplate07Component } from './components/invitation-template07/invitation-template07.component';

@NgModule({
  declarations: [
    AppComponent,
    MasterPageComponent,
    InvitationTemplate01Component,
    InvitationTemplate02Component,
    InvitationTemplate03Component,
    InvitationTemplate04Component,
    InvitationTemplate05Component,
    ToLegacyPipe,
    InvitationTemplate06Component,
    InvitationTemplate07Component
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
