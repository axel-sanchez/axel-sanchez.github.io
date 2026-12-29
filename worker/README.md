# Chat del CV: cómo publicarlo

No hace falta instalar Node: Cloudflare compila el Worker desde GitHub.

1. Subí estos cambios a GitHub (el chat sigue oculto en la web hasta el paso 5).
2. Creá la API key en https://aistudio.google.com/apikey, en un proyecto **sin facturación** para quedarte en el plan gratis.
3. En https://dash.cloudflare.com: **Workers & Pages → Create → Import a repository** y elegí `axel-sanchez.github.io`.
   - Project name: `cv-chatbot`
   - Deploy command: `npx wrangler deploy --config worker/wrangler.jsonc`
4. En el Worker `cv-chatbot`: **Settings → Variables and Secrets → Add**, tipo **Secret**, nombre `GEMINI_API_KEY`.
   Nunca pegues la key en el repositorio.
5. Copiá la URL del Worker (`https://cv-chatbot.<tu-subdominio>.workers.dev`) en `chatUrl` dentro de `js/data.js`,
   cambiá el `?v=` de `data.js` en `index.html` y subí el cambio.

## Comprobar que funciona

Hacé una pregunta en la web publicada. En la pestaña Network del navegador, la respuesta trae
`"source": "gemini"` o `"source": "backup"`. Si siempre dice `backup`, mirá los **Logs** del Worker:
ahí aparece el error de Gemini.

## Mantenimiento

- El backend está en Python (`src/entry.py`).
- El bot lee `js/data.js` publicado en la web (lo actualiza en unos minutos) y `worker/src/notas.py`.
  Con cada push, Cloudflare vuelve a publicar el Worker.
- En `js/data.js` el objeto tiene que ser JSON estricto (sin comentarios ni comas finales).
- Los modelos se cambian en `GEMINI_MODEL` y `BACKUP_MODEL` (`src/entry.py`).
