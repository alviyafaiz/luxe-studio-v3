// import { NgModule } from '@angular/core';
// import { BrowserModule } from '@angular/platform-browser';
// import { ReactiveFormsModule } from '@angular/forms';
// import { RouterModule } from '@angular/router';

// import { AppComponent } from './app.component';

// import { APP_ROUTES } from './app-routing.module';

// import { HeroComponent } from './components/hero/hero.component';
// import { ServicesComponent } from './components/services/services.component';
// import { PortfolioComponent } from './components/portfolio/portfolio.component';
// import { ContactComponent } from './components/contact/contact.component';

// @NgModule({
//   declarations: [
//     AppComponent
//   ],
//   imports: [
//     BrowserModule,
//     ReactiveFormsModule,

//     RouterModule.forRoot(APP_ROUTES),

//     HeroComponent,
//     ServicesComponent,
//     PortfolioComponent,
//     ContactComponent
//   ],
//   providers: [],
//   bootstrap: [AppComponent]
// })
// export class AppModule { }
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { APP_ROUTES } from './app-routing.module';

import { HeroComponent } from './components/hero/hero.component';
import { ServicesComponent } from './components/services/services.component';
import { PortfolioComponent } from './components/portfolio/portfolio.component';
import { ContactComponent } from './components/contact/contact.component';

@NgModule({
  imports: [
    BrowserModule,
    RouterModule.forRoot(APP_ROUTES),
    HeroComponent,
    ServicesComponent,
    PortfolioComponent,
    ContactComponent
  ]
})
export class AppModule { }