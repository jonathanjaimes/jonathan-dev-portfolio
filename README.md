# Portafolio · React Native Developer

Portafolio completo para una desarrolladora especialista en **React Native**: web pública,
tutoriales propios, blog, área de suscriptores con login y dashboard privado.

Construido como una SPA de React + TypeScript, con una capa de API mock incluida para que el
proyecto funcione sin backend, y preparada para apuntar a un backend REST real cambiando una
variable de entorno.

---

## Stack

| Capa | Elección | Por qué |
| --- | --- | --- |
| Build | **Vite 6** | Arranque instantáneo, HMR y build de producción pequeño |
| UI | **React 19** | Requisito del proyecto |
| Lenguaje | **TypeScript** en modo `strict` | Sin `any`, sin errores silenciosos |
| Estilos | **Tailwind CSS v4** (plugin de Vite) | Sin configuración de PostCSS; tokens en `@theme` |
| Rutas | **React Router 7** | Rutas anidadas + guardas por layout (`ProtectedRoute`) |
| Contenido | **react-markdown + remark-gfm** | Tutoriales, blog y casos de estudio en markdown |
| Estado | Contexto de React + hooks propios | El estado del servidor se gestiona con `useAsync` y la caché en memoria |
| Tests | **Vitest + Testing Library + jsdom** | 21 tests de contrato de API y de flujos de usuario |
| Iconografía | Emoji + gradientes CSS | Cero dependencias de imágenes externas |

Sin librería de componentes: los primitivos (`Button`, `Field`, `Badge`, `Cover`…) están en
`src/components/ui` y se estilan con clases semánticas definidas en `src/index.css`.

---

## Arrancar

```bash
npm install          # o pnpm install
npm run dev          # http://127.0.0.1:5173
```

Otros scripts:

```bash
npm run build        # typecheck + build de producción en dist/
npm run preview      # sirve dist/ localmente
npm run typecheck    # tsc --noEmit
npm test             # suite de Vitest (21 tests)
npm run test:watch   # modo watch
```

> Si tu caché de npm tiene permisos raros en un entorno restringido:
> `npm install --cache ./.npm-cache --logs-dir ./.npm-logs`

---

## Cuentas de demostración

El login es funcional contra el servidor mock. En la propia pantalla de acceso hay botones para
rellenar cada cuenta. Cada plan ve un nivel de contenido distinto.

| Correo | Contraseña | Plan | Qué demuestra |
| --- | --- | --- | --- |
| `demo@martaruiz.dev` | `demo1234` | Pro | Todo el catálogo desbloqueado, dashboard completo |
| `free@martaruiz.dev` | `free1234` | Free | Cursos y recursos bloqueados, muro de pago en tutoriales premium |
| `team@martaruiz.dev` | `team1234` | Team | 5 asientos y acceso al contenido de equipo |

También puedes registrarte: `POST /auth/register` da de alta la cuenta en memoria y aplica el
plan elegido en estado `trialing`.

---

## Mapa de rutas

### Públicas

| Ruta | Página |
| --- | --- |
| `/` | Portada: hero, métricas, stack, destacados, testimonios y CTA |
| `/proyectos` | Listado con búsqueda, filtro por plataforma, orden y paginación |
| `/proyectos/:slug` | Caso de estudio completo en markdown, métricas y enlaces |
| `/tutoriales` | Listado con búsqueda, nivel, acceso (gratis/premium), etiquetas y orden |
| `/tutoriales/:slug` | Tutorial completo o vista previa + muro de pago |
| `/blog` | Listado con búsqueda, temas y orden |
| `/blog/:slug` | Artículo con relacionados y compartir |
| `/sobre-mi` | Biografía, stack por niveles, trayectoria y testimonios |
| `/precios` | Planes (free/pro/team), FAQ y cambio de plan si hay sesión |
| `/contacto` | Formulario validado en servidor + datos de contacto |
| `/login`, `/registro` | Acceso y alta de suscriptores |

### Privadas

| Ruta | Página |
| --- | --- |
| `/dashboard` | Área de suscriptores. Protegida por `ProtectedRoute`: sin sesión redirige a `/login` guardando el destino |

El dashboard tiene cinco pestañas con `role="tablist"`: **Resumen** (KPIs, progreso global,
suscripción y actividad), **Cursos** (progreso por lección), **Recursos** (descargas con gating
por plan), **Facturación** (historial de facturas) y **Perfil** (datos y zona sensible).

---

## Arquitectura

```
src/
├── api/                 # Cliente HTTP, contrato REST y servidor mock
│   ├── contracts.ts     #   proyecciones que devuelve la API (listado sin body)
│   ├── errors.ts        #   ApiError con status/code/details
│   ├── http.ts          #   fetch real o delegación al mock según VITE_API_URL
│   ├── index.ts         #   endpoints tipados (login, fetchProjects, fetchDashboard…)
│   ├── mockServer.ts    #   router de rutas REST + reglas de negocio y gating
│   └── token.ts         #   almacén del token y firma/validación (JWT-like)
├── components/
│   ├── cards/           # ProjectCard, TutorialCard, PostCard
│   ├── dashboard/       # Paneles del área privada
│   ├── layout/          # Header, Footer, Layout (skip-link + scroll restore)
│   └── ui/              # Primitivos: Cover, Field, Badges, Pagination, States…
├── data/                # Contenido semilla: perfil, proyectos, tutoriales, blog, planes
├── features/auth/       # AuthContext, AuthProvider, useAuth, ProtectedRoute
├── hooks/               # useAsync (abort + loading/error), useDebouncedValue…
├── lib/                 # cx (clases) y formateo de fechas/números en es-ES
├── pages/               # Una página por ruta
├── test/                # Setup de Testing Library y tests de flujo
└── types/               # Modelo de dominio compartido
```

### Decisiones que merece la pena señalar

- **El contenido no está hardcodeado en los componentes.** Todo sale de `src/data` a través de
  la capa de API. Cambiar el contenido no toca ni una página.
- **Los listados no viajan con el cuerpo completo.** `stripBody` recorta el markdown en los
  endpoints de listado: el contrato devuelve `ProjectListItem` (sin `body`) y el detalle
  `ProjectDetail`. Los tipos lo reflejan.
- **El gating por plan vive en el servidor**, no en la UI. `GET /tutorials/:slug` decide si
  recorta el cuerpo según el plan del token; la UI sólo pinta el muro de pago cuando
  `locked === true`.
- **Portadas generadas con CSS.** Cada contenido tiene `cover: { from, to, icon }` y se pinta
  con un gradiente. El sitio funciona sin red y sin CDN de imágenes.
- **Cancelación real de peticiones.** `useAsync` aborta la petición anterior al desmontar o al
  cambiar de filtros, y los `AbortError` no se muestran como error de usuario.

### Cambiar a un backend real

El cliente habla el mismo contrato tanto en modo mock como real:

```bash
# .env.local
VITE_API_URL=https://api.tudominio.com
```

Rutas que debe exponer tu backend:

```
GET    /profile                  GET    /plans
POST   /auth/login               POST   /auth/register
GET    /auth/me                  POST   /auth/logout
GET    /projects                 GET    /projects/:slug
GET    /tutorials                GET    /tutorials/:slug
GET    /posts                    GET    /posts/:slug
GET    /dashboard
POST   /dashboard/courses/:id/progress
POST   /dashboard/resources/:id/download
POST   /dashboard/plan
POST   /contact                  POST   /newsletter
```

Todas las respuestas paginadas usan `{ items, total, page, pageSize, hasMore }`. Los errores usan
`{ message, code, details }` con el status HTTP correspondiente (`401`/`403`/`404`/`400`).

---

## Tests

```bash
npm test
```

21 tests en dos suites:

- `src/api/mockServer.test.ts` — contrato de la API: autenticación, paginación, filtros, 404,
  gating de tutoriales premium, progreso de cursos, descargas bloqueadas y validación de
  formularios.
- `src/test/app.test.tsx` — flujos de usuario con Testing Library: portada con datos remotos,
  redirección de ruta protegida, 404, filtrado con debounce, login correcto, login fallido y
  muro de pago del contenido premium.

---

## Accesibilidad

- Enlace «Saltar al contenido principal» en el layout.
- Landmarks (`header`, `main`, `nav`, `footer`, `aside`) y `aria-label` en cada `nav`.
- Tabs del dashboard con `role="tablist"`, `aria-selected` y `aria-controls`.
- Formularios con `label`, `aria-invalid`, `aria-describedby` para ayuda y error, y errores con
  `role="alert"`.
- `aria-pressed` en filtros, `aria-current="page"` en la navegación activa, `role="status"` en
  contadores y avisos.
- Portadas decorativas con `aria-hidden`; las informativas, marcadas como no decorativas.
- Soporte de `prefers-reduced-motion`: desactiva animaciones y scroll suave.

---

## Despliegue

Es una SPA con rutas del lado del cliente: configura el rewrite a `index.html`.

- **Vercel / Netlify**: build `npm run build`, salida `dist`, rewrite `/* → /index.html`.
- **Nginx**: `try_files $uri $uri/ /index.html;`

---

## Qué es demo y qué no

- El login, el gating por plan, el progreso de cursos, las descargas y los formularios **funcionan
  de verdad** contra el servidor mock.
- Los pagos no están integrados: cambiar de plan actualiza la suscripción en memoria.
- `data/subscribers.ts` contiene las contraseñas de las cuentas de demostración: en un proyecto
  real ese archivo no existiría y el mock se sustituiría por el backend.
