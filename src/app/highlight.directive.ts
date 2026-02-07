import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
    selector: '[appHighlight]',
    standalone: true // Definida como standalone para poder usarla en cualquier componente sin depender de módulos.
})
export class HighlightDirective implements OnChanges {
    // Recibimos el precio actual como entrada. El alias 'appHighlight' permite usar la directiva como: [appHighlight]="item.price"
    @Input('appHighlight') value: number = 0;

    // Guardamos el estado anterior para saber si el precio subió o bajó en la última actualización.
    private lastValue: number = 0;

    constructor(
        private el: ElementRef,
        private renderer: Renderer2 // Usamos Renderer2 en lugar de manipular el DOM directamente (es más seguro y sigue las buenas prácticas).
    ) { }

    /**
     * Este método se dispara cada vez que el precio (value) cambia.
     * Es perfecto para reaccionar a flujos de datos en tiempo real.
     */
    ngOnChanges() {
        // Determinamos el color: verde si el precio subió, rojo si bajó.
        const color = this.value > this.lastValue ? 'rgba(34, 197, 94, 0.4)' : 'rgba(239, 68, 68, 0.4)';

        // Aplicamos el estilo de fondo al elemento.
        // El uso de RGBA da ese toque sutil de transparencia que no tapa el texto.
        this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', color);

        // Creamos el efecto de "parpadeo" (flash).
        // Pasados 150ms, devolvemos el fondo a transparente.
        setTimeout(() => {
            this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', 'transparent');
        }, 150);

        // Actualizamos el último valor para que la siguiente comparación sea correcta.
        this.lastValue = this.value;
    }
}