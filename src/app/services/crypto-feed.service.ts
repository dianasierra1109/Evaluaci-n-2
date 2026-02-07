import { Injectable, signal } from '@angular/core';

/**
 * Este servicio actúa como nuestra "fuente de la verdad".
 * Se encarga de generar y distribuir los datos de las criptos a toda la app.
 */
@Injectable({
    providedIn: 'root' // Lo registramos en la raíz para que sea un singleton (una única instancia)
})
export class CryptoFeedService {

    // Usamos un Signal privado para manejar el estado interno de los activos.
    // Los Signals son ideales aquí porque notifican cambios de forma muy rápida.
    private assetsSignal = signal<any[]>([]);

    // Exponemos el Signal como solo lectura. Así, los componentes pueden leer
    // los datos pero no pueden "ensuciar" o modificar el estado desde fuera.
    public assets = this.assetsSignal.asReadonly();

    constructor() {
        // En cuanto el servicio arranca, empezamos a emitir datos.
        this.startMockFeed();
    }

    /**
     * Simulamos un flujo de datos (WebSocket) mediante un intervalo.
     * En un entorno real, aquí conectaríamos con una API como las de Binance o Coinbase.
     */
    private startMockFeed() {
        // Los 5 activos que se solicitan en el requerimiento técnico.
        const symbols = ['BTC', 'ETH', 'SOL', 'DOT', 'ADA'];

        setInterval(() => {
            // Mapeamos los símbolos para generar un nuevo objeto de datos por cada uno.
            const newData = symbols.map(s => ({
                symbol: s,
                price: this.getRandomPrice(s),
                timestamp: Date.now() // Guardamos el momento exacto para cálculos de tiempo real
            }));

            // Actualizamos el Signal. Esto disparará automáticamente la actualización
            // de la interfaz en cualquier lugar donde se esté usando.
            this.assetsSignal.set(newData);
        }, 200); // Frecuencia de 200ms: lo suficientemente rápido para parecer tiempo real.
    }

    /**
     * Función auxiliar para generar precios realistas.
     * No usamos números aleatorios puros, sino que fluctuamos sobre una base real.
     */
    private getRandomPrice(symbol: string): number {
        // Valores de mercado aproximados para que los datos tengan sentido visual.
        const bases: any = { 'BTC': 70200, 'ETH': 2055, 'SOL': 87.01, 'DOT': 1.35, 'ADA': 0.5 };

        // Retornamos el precio base + una pequeña variación aleatoria del 1%.
        return bases[symbol] + (Math.random() * (bases[symbol] * 0.01));
    }
}