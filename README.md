# Fundación Olas de Cambio — Plataforma Web (Astro + PocketBase)

Landing moderna, accesible y liviana para **Fundación Olas de Cambio** (Los Vilos, Chile), diseñada para correr a **$0** en **Google Cloud Platform (`e2-micro` Always Free)** + **Cloudflare**.

## Arquitectura

```text
olas-de-cambio/
├── frontend/   # Astro + Tailwind CSS (estático + islas dinámicas para collage y noticias)
└── backend/    # PocketBase (Go + SQLite embebido + panel admin + hook de ranking por clics)
```

### Cómo funciona el Ranking Orgánico de Fotos
- Todas las fotos (tanto las subidas a la **galería** como las asociadas a **noticias**) viven en la colección unificada `photos` de PocketBase.
- La colección `photos` es **solo lectura** para visitantes públicos y **escritura solo para administradores** desde el panel de PocketBase (`/_/`).
- Cuando un visitante pincha cualquier foto (en el collage o en una noticia), se abre el visor ampliado y se dispara `POST /api/photos/{id}/click` (máximo 1 vez por sesión en navegador + control anti-spam en servidor).
- La sección principal muestra un **collage tipo Bento dinámico** donde las fotos con más vistas ocupan automáticamente los espacios más grandes.

---

## Cómo correrlo en local (Windows 10)

### 1. Levantar el Backend (PocketBase)
Abre una terminal en `backend/` y ejecuta:

```powershell
.\pocketbase.exe serve
```

- API local: `http://127.0.0.1:8090`
- Panel de Administración: `http://127.0.0.1:8090/_/` *(la primera vez te pedirá crear tu cuenta de superusuario administrador)*.
- Las colecciones `news` y `photos` se crean automáticamente gracias a `backend/pb_migrations/`.

### 2. Levantar el Frontend (Astro)
Abre una segunda terminal en `frontend/` y ejecuta:

```powershell
npm.cmd run dev
```

*(Nota: en Windows 10, si PowerShell bloquea `npm`, usa `npm.cmd` o habilita scripts con `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.)*

- Sitio local: `http://localhost:4321`

---

## Checklist para subir a producción ($0 en GCP + Cloudflare)

1. **GCP Compute Engine (`e2-micro` Always Free):**
   - Región: `us-west1` (Oregón), `us-central1` (Iowa) o `us-east1` (Carolina del Sur).
   - Disco: **Standard persistent disk** (hasta 30 GB).
   - Red: **Standard network service tier**.
   - Configurar **Swap de 1 GB** y **Presupuesto + Alerta** en Billing (ej. $1 y $5 USD).
2. **Backend (PocketBase):**
   - Subir el binario Linux `amd64` de PocketBase junto con `pb_migrations/` y `pb_hooks/` a la VM.
   - Exponer con HTTPS (Caddy o Nginx) detrás de **Cloudflare** con caché activado para `/api/files/*` (imágenes/thumbnails).
3. **Frontend (Astro):**
   - **Recomendado:** compilar y publicar `frontend/` gratis en **Cloudflare Pages** apuntando `PUBLIC_POCKETBASE_URL` a tu subdominio de API (ej. `https://api.olasdecambio.cl`). Así nunca compilas Node dentro de la `e2-micro`.
4. **Optimización de fotos:**
   - Subir fotos preferentemente en **WebP** (máx. 1200–1600 px). PocketBase además genera miniaturas livianas (`400x300`, `800x600`, `1200x0`) automáticamente.
