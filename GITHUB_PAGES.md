# Publicar Financial Dashboard en GitHub Pages

El repositorio incluye un despliegue de demostración del **frontend React + Vite**.

- URL prevista: https://cyber-g3.github.io/ai-engineering-financial-dashboard1/
- Workflow: `.github/workflows/deploy-financial-dashboard.yml`
- El workflow ejecuta `npm ci`, `npm run build` y despliega `frontend/dist`.
- El frontend se construye con el `base` de Vite correspondiente al nombre del repositorio.
- **GitHub Pages no ejecuta FastAPI ni Docker.** La página pública utiliza datos sintéticos deterministas, con una advertencia visible. No son datos reales ni resultados del backend.

## Activación (requiere acceso de administrador)
En **Settings → Pages → Build and deployment**, selecciona **GitHub Actions**. Luego abre **Actions** y ejecuta el workflow `Deploy Financial Dashboard to GitHub Pages` si no se ha ejecutado automáticamente.

Para ejecutar la aplicación completa con la API usa las instrucciones del README principal y `docker compose up --build`.
