import { Component, inject, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CryptoFeedService } from './services/crypto-feed.service';
import { HighlightDirective } from './highlight.directive';

@Component({
  selector: 'app-root',
  standalone: true,
  // En Angular moderno (Standalone), importamos directamente lo que necesitamos
  // CommonModule nos da pipes, FormsModule el enlace bidireccional y nuestra directiva el feedback visual.
  imports: [CommonModule, HighlightDirective, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  // Inyectamos el servicio que trae los precios. Al usar 'inject', el código es más limpio que en el constructor.
  private feed = inject(CryptoFeedService);

  // Exponemos el Signal del servicio para que la vista se actualice automáticamente cuando cambien los precios.
  public cryptoData = this.feed.assets;

  // Referencia para nuestro Web Worker, que se encargará del procesamiento pesado.
  private worker: Worker | null = null;

  // Creamos un Signal para el umbral de alerta. Si el usuario cambia este valor,
  // cualquier parte de la app que lo use se enterará de inmediato sin necesidad de Observables.
  public threshold = signal<number>(1000);

  // Signal para guardar lo que dice el Worker
  public workerData = signal<any[]>([]);

  constructor() {
    // Verificamos si el navegador soporta Web Workers para evitar errores en entornos antiguos.
    if (typeof Worker !== 'undefined') {

      // Inicializamos el Worker. Usamos una URL relativa para que Angular lo localice correctamente tras compilar.
      this.worker = new Worker(new URL('./app.worker', import.meta.url));

      // Escuchamos las respuestas del Worker. Aquí llegarían los cálculos de promedios o volatilidad
      // realizados en el hilo secundario para no "congelar" la pantalla del usuario.
      this.worker.onmessage = ({ data }) => {
        this.workerData.set(data);
      };

      // El 'effect' es como un vigilante: cada vez que el Signal 'cryptoData' cambie de valor,
      // este bloque se ejecuta y le manda los datos frescos al Worker para que trabaje.
      effect(() => {
        const currentData = this.cryptoData();

        // Solo enviamos datos cuando tengamos la lista completa de los 5 activos.
        if (this.worker && currentData.length === 5) {
          // El método postMessage envía una copia de los datos al hilo del Worker.
          this.worker.postMessage({ history: currentData });
        }
      });
    } else {
      console.warn('Los Web Workers no están disponibles en este navegador.');
    }
  }
  getVolatility(symbol: string): string {
    const data = this.workerData().find(d => d.symbol === symbol);
    return data ? data.volatility : '0.00';
  }
}