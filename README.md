# App Inglés · Kalinago Travel — Fase 1 (S1)

PWA para practicar inglés de atención al viajero. Sin servidor: el progreso se guarda en IndexedDB del dispositivo.

## Estado (22 dic 2026)
- Implementado: inicio con meta diaria y racha; lista de lecciones por categoría; práctica por frase con escucha normal y lenta (síntesis del navegador); autoevaluación "La dije en voz alta"; sesión guardada y estado de lección.
- Contenido: 5 lecciones B1, 8 frases cada una, fuente `claude/fase1-contenido-lecciones.md` (v0.3). Todas marcadas "no revisado por nativo".
- Pendiente de la Fase 1: reconocimiento de voz con aviso previo al micrófono y precisión; copia de seguridad (exportar e importar); borrar progreso con confirmación; ajustes de meta diaria en pantalla; pruebas automatizadas; ajuste a los mockups aprobados; carga del contenido de tours desde las fichas.
- Seguridad: `npm audit` sin vulnerabilidades (22 dic 2026). Sin secretos en el repositorio.

## Comandos
```bash
npm install          # instala dependencias (usa package-lock.json)
npm start            # desarrollo en http://localhost:4200
npm run build        # build de producción en dist/app-ingles/browser
npm audit            # antes de cada entrega
```

## Estructura
- `src/app/content/lessons.ts` — contenido de las lecciones (sin precios ni datos personales).
- `src/app/core/progress.service.ts` — progreso en IndexedDB, racha y minutos del día.
- `src/app/core/speech.ts` — síntesis de voz del navegador.
- `src/app/pages/` — inicio, lecciones y práctica.
- `public/manifest.webmanifest`, `ngsw-config.json` — PWA e instalación sin conexión.

## Reglas que no se rompen
- No se guarda audio. La app no se conecta a ningún sistema interno.
- Ningún precio, tarifa, neto, margen ni ruta interna de imágenes entra al repositorio.
- Publicación en GitHub Pages solo con repositorio público y sin datos sensibles (decisión del 22 dic 2026).
