# Monitor de Cripto-Activos en Tiempo Real
## Programación III - Módulo 1

Este proyecto es una aplicación web de alto rendimiento desarrollada con **Angular 21.1.3**, diseñada para la visualización y monitoreo de activos digitales en tiempo real. La arquitectura se centra en la eficiencia, utilizando técnicas modernas de procesamiento asíncrono y reactividad granular.

---

## 👤 Información del Estudiante
*   **Nombre:** Diana Sierra
*   **Cédula de Identidad:** 30.730.461
*   **Carrera:** Ingeniería en Informática
*   **Trayecto:** Tercer Trayecto (T3)
*   **Materia:** Programación III
*   **Módulo:** 1

---

## 📝 Descripción de la Aplicación
La aplicación es un **Dashboard de Criptomonedas** interactivo que permite supervisar las variaciones de precios de activos como Bitcoin (BTC), Ethereum (ETH) y otros.

El sistema simula un entorno de mercado donde los datos se actualizan cada 200ms. Los usuarios pueden establecer umbrales de alerta personalizados; cuando el precio de un activo supera el límite definido, la interfaz responde visualmente cambiando su estilo y resaltando el valor, facilitando la toma de decisiones rápida.

---

## 🚀 Características Técnicas Destacadas

Para garantizar un rendimiento óptimo, la aplicación implementa las siguientes tecnologías y patrones:

1.  **Angular Signals:** Utilizado para la gestión del estado de los precios, permitiendo que solo las partes necesarias de la interfaz se actualicen, evitando re-renderizados costosos.
2.  **Web Workers:** Los cálculos estadísticos pesados se delegan a un hilo secundario de ejecución (`app.worker.ts`), lo que evita que la interfaz de usuario se congele o se vuelva lenta durante el procesamiento de datos.
3.  **Control Flow Moderno:** Implementación de las nuevas sintaxis `@for` y `@if` de Angular 17, optimizando el manejo de listas mediante la función `track`.
4.  **Highlight Directive:** Una directiva personalizada que gestiona el ciclo de vida del componente para aplicar efectos visuales inmediatos (cambios de color) ante cada fluctuación de precio.
5.  **Arquitectura Standalone:** Un diseño limpio sin `NgModules`, facilitando la carga diferida (lazy loading) y reduciendo el tamaño del bundle.

---

## 🛠️ Tecnologías y Herramientas
*   **Framework:** Angular 21.1.3
*   **Lenguaje:** TypeScript
*   **Estilos:** SCSS con diseño responsivo.
*   **Procesamiento:** Web Workers API.
*   **Estado:** Angular Signals API.

---

## 📂 Estructura Principal
*   `src/app/services/crypto-feed.service.ts`: Proveedor de datos reactivos.
*   `src/app/worker/app.worker.ts`: Lógica de cómputo en segundo plano.
*   `src/app/directives/highlight.directive.ts`: Lógica de visualización dinámica.
*   `src/app/app.component.ts`: Integración de lógica y componentes de interfaz.

---

## 🔧 Guía de Ejecución

1.  **Instalar dependencias:**
    ```bash
    npm install
    ```

2.  **Ejecutar servidor de desarrollo:**
    ```bash
    ng serve
    ```
3.  **Acceso:**
    Navegar a `http://localhost:4200/` en cualquier navegador moderno.

---

> **Nota de Ingeniería:** Este proyecto demuestra la capacidad de Angular para manejar flujos de datos masivos sin comprometer la experiencia del usuario (UX), aplicando principios de ingeniería de software para la optimización de recursos del lado del cliente.