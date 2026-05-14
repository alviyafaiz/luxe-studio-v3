// import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

// import { AppModule } from './app/app.module';


// platformBrowserDynamic().bootstrapModule(AppModule)
//   .catch(err => console.error(err));
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { AppComponent } from './app/app.component';
import { APP_ROUTES } from './app/app-routing.module';
import * as AOS from 'aos';


AOS.init({
  duration: 800,
  once: true, // This ensures animation only happens once
  mirror: false
});

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(APP_ROUTES,withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }) )
  ]
}).catch(err => console.error(err));