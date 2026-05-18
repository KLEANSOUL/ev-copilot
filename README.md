# EV Copilot — Guía de despliegue

## Estructura del proyecto
```
ev-copilot/
├── public/
│   ├── favicon.svg
│   ├── icon-192.png
│   ├── icon-512.png
│   └── apple-touch-icon.png
├── src/
│   ├── main.jsx
│   └── App.jsx
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

---

## Paso 1 — Subir a GitHub

1. Ve a [github.com](https://github.com) y crea una cuenta (gratis)
2. Pulsa **"New repository"** → ponle nombre: `ev-copilot`
3. Deja en **Public** y pulsa **Create repository**
4. En tu Mac/PC, instala [GitHub Desktop](https://desktop.github.com) (más fácil)
5. Abre GitHub Desktop → **Add existing repository** → selecciona la carpeta `ev-copilot`
6. Pulsa **Publish repository**

---

## Paso 2 — Desplegar en Vercel

1. Ve a [vercel.com](https://vercel.com) → **Sign up with GitHub**
2. Pulsa **"Add New Project"**
3. Selecciona el repositorio `ev-copilot`
4. Vercel detecta Vite automáticamente → pulsa **Deploy**
5. En ~2 minutos tendrás una URL tipo: `ev-copilot.vercel.app`

---

## Paso 3 — Instalar en el móvil como app

### En iPhone (Safari):
1. Abre la URL en **Safari** (no Chrome)
2. Pulsa el botón **Compartir** (cuadrado con flecha)
3. Selecciona **"Añadir a pantalla de inicio"**
4. Ponle nombre y pulsa **Añadir**
5. ¡Ya aparece como app en tu pantalla de inicio!

### En Android (Chrome):
1. Abre la URL en **Chrome**
2. Pulsa los **tres puntos** (menú)
3. Selecciona **"Añadir a pantalla de inicio"** o **"Instalar app"**
4. Pulsa **Instalar**

---

## Desarrollo local (opcional)

Si quieres hacer cambios antes de subir:

```bash
# Instalar dependencias (solo la primera vez)
npm install

# Arrancar en local
npm run dev
# → Abre http://localhost:5173

# Compilar para producción
npm run build
```

---

## Actualizar la app

Cada vez que subas cambios a GitHub, Vercel redespliega automáticamente en segundos.
Los usuarios con la PWA instalada recibirán la actualización la próxima vez que abran la app.
