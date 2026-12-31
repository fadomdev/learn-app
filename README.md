# LearnApp — Interactive English Studio

Aplicación web interactiva para aprender inglés (flashcards con pronunciación nativa, filtros por nivel CEFR y seguimiento de progreso), desarrollada además como proyecto real para dominar **Git y GitHub** hasta nivel *maintainer*.

## Funcionalidades del MVP

- **Flashcards interactivas** con volteo por clic o teclado (`Espacio`, `←`, `→`, `L`).
- **Pronunciación con audio real** (inglés US / UK) usando la Web Speech API del navegador.
- **Filtros por nivel CEFR** (`A2`, `B1`, `B2`) y seguimiento de tarjetas dominadas.
- **Suite de pruebas unitarias** con Vitest lista para CI/CD y debugging con `git bisect`.

## Desarrollo local

```bash
npm install
npm run dev
```

## Scripts disponibles

- `npm run dev` — Inicia el servidor de desarrollo con Vite.
- `npm test` — Ejecuta las pruebas unitarias con Vitest.
- `npm run typecheck` — Verifica tipos con TypeScript (`tsc --noEmit`).
- `npm run build` — Genera el build de producción en `dist/`.
- `npm run preview` — Previsualiza localmente el build de producción.

## Licencia

[MIT](./LICENSE)
