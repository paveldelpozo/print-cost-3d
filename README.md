# PrintCost 3D

Calculadora de costes de impresión 3D. Estima el coste real de una pieza considerando filamento, electricidad y amortización de la impresora.

## Stack

- **Nuxt 3** — Framework Vue 3 con SSR y file-based routing
- **Tailwind CSS v4** — CSS utility-first con variables CSS para theming
- **Pinia** — Estado global reactivo
- **TypeScript** — Tipado en toda la base
- **Heroicons** — Iconos SVG integrados como componentes Vue
- **html2canvas** — Exportación de tarjeta de costes a PNG

## Puesta en marcha

```bash
pnpm install
npx nuxt dev       # http://localhost:3000
npx nuxt build     # producción en .output/
```

## Estructura

```
pages/          → index (calculadora), projects (guardados), settings (tarifas)
components/     → UI y negocio (CostForm, CostBreakdown, ProjectList…)
composables/    → useTheme, useToast, useExport
stores/         → costStore (Pinia)
types/          → interfaces TypeScript
assets/css/     → Tailwind v4 con variables de tema (claro/oscuro)
```

## Funcionalidades

- **Cálculo en tiempo real** — Coste de filamento, electricidad y amortización
- **Guardar / Cargar proyectos** — Persistencia en localStorage
- **Exportar PNG** — Tarjeta de resumen copiable al portapapeles
- **Tema claro/oscuro** — Toggle con persistencia y detección del sistema
- **Tarifas por defecto** — Configuración reutilizable de precios base
- **Navegación responsive** — Header con indicador de sección activa

## Objetivos

Proyecto personal para llevar un control preciso de los costes de impresión 3D, con una interfaz limpia y rápida. El roadmap de mejoras está en [`docs/roadmap.md`](docs/roadmap.md).
