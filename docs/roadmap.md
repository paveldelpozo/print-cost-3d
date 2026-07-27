# Roadmap — PrintCost 3D

## 🎯 Funcionales (nuevas capacidades)

### Alto impacto

- **Librería de materiales** — Predefinir PLA, PETG, ABS con precios típicos en vez de escribir el precio del filamento manualmente. Selector rápido de material que auto-rellena el precio.
- **Perfiles de impresora** — Guardar combinaciones de consumo (kW) + amortización (€/h) como "Ender 3", "Bambu Lab X1", "Prusa MK4" y reutilizarlas.
- **Margen de beneficio** — Añadir porcentaje o importe fijo sobre el coste total para calcular precio de venta al público.
- **Cálculo por lote** — Indicar cantidad de copias y obtener coste unitario + coste total del lote.
- **Historial de proyectos** — Versión actual vs anterior, ver evolución de costes en el tiempo.

### Medio impacto

- **Exportar/importar proyectos** — JSON descargable para compartir proyectos entre dispositivos o con otras personas.
- **Gráfico de costes** — Mini pie chart o barra apilada en el desglose para visualizar la proporción de cada coste.
- **Multi-moneda** — Selector EUR/USD/GBP con formateo `Intl.NumberFormat` y tipo de cambio configurable.
- **Multi-material** — Varios filamentos en un mismo proyecto (ej. cuerpo en PLA + soportes en PVA) con pesos individuales.
- **Precio del filamento por kg vs por carrete** — Indicar precio del carrete completo y su peso para calcular el coste real por gramo.

## 🛠️ Técnicas (calidad de código)

- **Eliminar `TariffForm.vue`** — Componente muerto que ya no se renderiza en ninguna página.
- **Unificar acceso a localStorage** — Settings y store tienen dos implementaciones separadas de la misma persistencia; centralizar.
- **Sanitizar inputs** — Validar NaN, negativos, vacíos con feedback visual (borde rojo, mensaje de error).
- **Centralizar `useToast`** — Migrar de estado modular a Pinia store para mejor ciclo de vida y testabilidad.
- **Extraer cálculo a función pura** — Separar la lógica de `breakdown` del store para poder testearla unitariamente.
- **Pruebas automatizadas** — Tests unitarios (Vitest) para la función de cálculo y tests de componentes (Vue Test Utils).
- **TypeScript strict** — Activar `strict: true` en tsconfig y limpiar errores.

## 🎨 UX / UI

- **Tema oscuro por defecto** — Actualmente `useTheme` fuerza dark incluso si el sistema operativo está en modo claro. Cambiar a que respete `prefers-color-scheme`.
- **Atajos de teclado** — `Ctrl+Enter` para guardar proyecto, `Escape` para volver desde cualquier página.
- **Feedback visual en inputs** — Borde rojo + mensaje si el valor es inválido o está vacío.
- **Confirmación antes de eliminar** — Diálogo de confirmación al borrar un proyecto guardado.
- **Animaciones suaves** — Transiciones entre páginas con `vue-router` y transiciones de componentes.
- **Modo quiosco / presentación** — Vista simplificada sin cabecera para mostrar solo el desglose en una pantalla.

## 📐 Arquitectura

- **Migrar a Nuxt 4** — Cuando esté estable, migrar para aprovechar las mejoras de rendimiento y la nueva estructura de directorios.
- **PWA / offline** — Service worker con `@vite-pwa/nuxt` para que funcione sin conexión.
- **Backend opcional** — API ligera con `nuxt-server` para sincronización de proyectos entre dispositivos (futuro lejano).
