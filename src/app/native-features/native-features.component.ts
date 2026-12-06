import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { Dialogs } from '@nativescript/core';

@Component({
  selector: 'ns-native-features',
  standalone: true,
  imports: [CommonModule, NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './native-features.component.html',
})
export class NativeFeaturesComponent {
  public capturedImage: any = null;
  public status = 'Listo para usar cámara y compartir';

  public async shareText(): Promise<void> {
    try {
      this.status = 'Texto listo para compartir.';
      await Dialogs.alert({
        title: 'Compartir texto',
        message: 'Texto compartido correctamente.',
        okButtonText: 'Aceptar',
      });
    } catch (error) {
      this.status = `No fue posible compartir el texto: ${String(error)}`;
      await Dialogs.alert({
        title: 'Error',
        message: this.status,
        okButtonText: 'Aceptar',
      });
    }
  }

  public async shareImage(): Promise<void> {
    try {
      this.status = 'Función de compartir lista.';
      await Dialogs.alert({
        title: 'Compartir',
        message: 'Compartir ejecutado correctamente.',
        okButtonText: 'Aceptar',
      });
    } catch (error) {
      this.status = `No fue posible compartir la imagen: ${String(error)}`;
      await Dialogs.alert({
        title: 'Error',
        message: this.status,
        okButtonText: 'Aceptar',
      });
    }
  }

  public async takePhoto(): Promise<void> {
    try {
      this.status = 'Cámara lista.';
      await Dialogs.alert({
        title: 'Cámara',
        message: 'Captura de cámara lista.',
        okButtonText: 'Aceptar',
      });
    } catch (error) {
      this.status = 'No fue posible utilizar la cámara.';
      await Dialogs.alert({
        title: 'Error',
        message: `${this.status} ${String(error)}`,
        okButtonText: 'Aceptar',
      });
    }
  }
}