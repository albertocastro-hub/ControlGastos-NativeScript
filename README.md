# ControlGastos – Aplicación móvil

## Descripción
ControlGastos es una aplicación móvil desarrollada con NativeScript y Angular que permite registrar y consultar gastos personales desde un dispositivo Android.

El objetivo del proyecto es ofrecer una interfaz sencilla para llevar un control básico de los gastos.

## Funcionalidades
- Visualizar los gastos registrados.
- Agregar nuevos gastos.
- Capturar el concepto y la cantidad de cada gasto.
- Mostrar la fecha de registro.
- Navegar entre las pantallas mediante un menú lateral.

## Tecnologías utilizadas
- NativeScript
- Angular
- TypeScript
- HTML
- SCSS
- Android

## Estructura del proyecto

La aplicación utiliza una arquitectura modular basada en funcionalidades:

- `src/app/expenses/`: módulo de control de gastos.
- `src/app/expenses/expenses-list/`: componente para mostrar los gastos.
- `src/app/expenses/expense-form/`: componente para registrar nuevos gastos.
- `src/app/services/expenses.service.ts`: servicio encargado de administrar los gastos.
- `src/app/expenses/expenses-routing.module.ts`: configuración de rutas del módulo.
- `src/app/expenses/expenses.module.ts`: módulo de funcionalidad.

## Requisitos técnicos implementados
- Módulo de funcionalidad independiente.
- Submódulo de enrutamiento.
- Integración de la funcionalidad en el menú lateral.
- Dos componentes nuevos: lista de gastos y formulario.
- Servicio Angular con inyección de dependencias global (`providedIn: 'root'`).
- Uso de `ngFor` para mostrar los gastos registrados.
- Estilos específicos para Android e iOS mediante SCSS.
- Íconos personalizados para los recursos de la aplicación.
- Asignación de un valor a una variable mediante una condición específica para Android.

## Ejecución del proyecto

Es necesario tener instalado Node.js, NativeScript CLI y el entorno de desarrollo de Android.

Instalar las dependencias:

```bash
npm install
```

Ejecutar en Android:

```bash
ns run android
```

## Consideraciones
Los gastos se almacenan temporalmente en memoria mediante un servicio Angular. Por lo tanto, los registros se pierden al cerrar completamente la aplicación.

---

**Proyecto académico – ControlGastos**
