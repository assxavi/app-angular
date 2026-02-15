import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

import { initializeApp } from 'firebase/app';
import { environment } from './environments/environments';

// Inicializamos Firebase ANTES de Angular
initializeApp(environment.firebase);

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
