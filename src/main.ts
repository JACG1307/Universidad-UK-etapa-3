import { platformNativeScript, runNativeScriptAngularApp } from '@nativescript/angular'
import '@nativescript/firebase-messaging'

import { AppModule } from './app/app.module'

runNativeScriptAngularApp({
  appModuleBootstrap: () =>
    platformNativeScript().bootstrapModule(AppModule),
})
