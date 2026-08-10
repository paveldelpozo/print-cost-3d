# Roadmap — PrintCost 3D

## ✅ Completado

- [x] **Librería de materiales** — PLA, PETG, ABS, TPU, etc. con precios típicos
- [x] **Perfiles de impresora** — Ender 3, Prusa, Bambu Lab, Voron, etc.
- [x] **Margen de beneficio** — Porcentaje sobre coste total
- [x] **Cálculo por lote** — Unidades + coste unitario y total
- [x] **Exportar/importar proyectos** — JSON descargable
- [x] **Gráfico de costes** — SVG donut chart
- [x] **Eliminar TariffForm.vue** — Componente muerto
- [x] **Unificar acceso a localStorage** — Constantes compartidas en `lib/constants.ts`
- [x] **Sanitizar inputs** — Watchers en store con clamp/NaN guard
- [x] **Extraer cálculo a función pura** — `lib/calculator.ts`
- [x] **Tema respeta prefers-color-scheme** — En primera visita sin localStorage
- [x] **Atajo Ctrl+Enter** — Guardar proyecto
- [x] **Confirmación antes de eliminar** — Modal en ProjectList
- [x] **Migrar a Nuxt 4** — v4.5.0 + Pinia v4
- [x] **Multi-material** — Varios filamentos en un mismo proyecto (ej. PLA + PVA) con pesos individuales
- [x] **Precio por carrete** — Precio del carrete + peso real → coste por gramo en `€/kg`
- [x] **Perfiles de material editables** — CRUD propio en Ajustes
- [x] **Gestor de filamentos** — Página `/filamentos` con stock, marca, código, material, tipo, color y enlace
- [x] **Histórico de precios** — Registro de fecha/precio/unidades al añadir stock
- [x] **Descuento de stock** — Confirmación al elegir un filamento en el proyecto para restar los gramos usados
- [x] **CRUD de marcas y tipos** — Gestores en Ajustes
- [x] **Menú lateral vertical en Ajustes** — Navegación en columna izquierda

## ⏳ Pendiente

### Funcionales

- [ ] **Historial de proyectos** — Al guardar, mantener versión anterior para comparar evolución de costes
- [ ] **Multi-moneda** — Selector EUR/USD/GBP con `Intl.NumberFormat` y tipo de cambio configurable

### Técnicas

- [ ] **Centralizar `useToast`** — Migrar de composable a Pinia store
- [ ] **Pruebas automatizadas** — Vitest para `lib/calculator.ts`, Vue Test Utils para componentes
- [ ] **`strict: true` en tsconfig** — Activar y limpiar errores

### UX/UI

- [ ] **Feedback visual en inputs** — Borde rojo + mensaje si valor inválido
- [ ] **Atajo Escape** — Navegar atrás desde cualquier página
- [ ] **Animaciones suaves** — Transiciones entre páginas con vue-router
- [ ] **Modo quiosco / presentación** — Vista simplificada sin cabecera

### Arquitectura

- [ ] **PWA / offline** — Service worker con `@vite-pwa/nuxt`
- [ ] **Backend opcional** — API ligera con `nuxt-server` para sincronización
