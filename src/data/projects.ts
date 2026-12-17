import type { Project } from '@/types';

/**
 * Lista de proyectos. Cada uno tiene su caso de estudio en markdown.
 * El orden del array es el orden de aparición en el grid.
 */
export const projects: Project[] = [
  {
    id: 'p-7',
    slug: 'wompi-fintech-platform',
    title: 'Wompi — Fintech Web & Mobile',
    tagline: 'Plataforma web y móvil escalable integrada con servicios AWS',
    description:
      'Desarrollo de flujos críticos fintech en React, Next.js, Vue.js y React Native, integrados con AWS y respaldados por pruebas unitarias.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/upwork-portfolio/wompi-architecture.png', alt: 'Wompi Architecture Diagram' },
    stack: ['React.js', 'Next.js', 'Vue.js', 'React Native', 'TypeScript', 'AWS', 'Jest'],
    platforms: ['web', 'ios', 'android'],
    metrics: [
      { label: 'Stacks en prod.', value: '4' },
      { label: 'Integración cloud', value: 'AWS' },
      { label: 'Flujos críticos', value: '100% test' },
    ],
    year: 2025,
    client: 'Wompi',
    role: 'Frontend Developer',
    status: 'shipped',
    featured: true,
    links: { web: 'https://www.upwork.com/freelancers/~01baaaf5ea00d70988' },
    body: `![Wompi Architecture Diagram](/upwork-portfolio/wompi-architecture.png)

## Contexto del proyecto

En **Wompi** participé en el desarrollo y evolución de aplicaciones web y móviles de alta disponibilidad para comercio y pagos digitales, trabajando directamente junto a Product Owners para transformar historias de usuario en entregas técnicas confiables.

## Qué construí

### 1. Interfaces escalables multi-framework
- Implementación de módulos web en **React**, **Next.js** y **Vue.js**, además de soporte en **React Native** para experiencias móviles.
- Aplicación estricta de **TypeScript** y principios **SOLID** para mantener la base de código extensible entre múltiples equipos.

### 2. Integración con AWS y diagnóstico en producción
- Conexión con servicios cloud en **AWS** para flujos transaccionales y monitoreo.
- Diagnóstico y resolución rápida de incidencias en producción, minimizando el impacto en comercios activos.

### 3. Calidad verificable
- Escritura y mantenimiento de pruebas unitarias para proteger reglas de negocio sensibles antes de cada despliegue.

## Valor para clientes en Upwork
Este caso demuestra capacidad real para tomar **plataformas web React/Next.js o apps móviles en producción**, integrarse con backends/cloud (AWS) y entregar código probado sin romper flujos existentes.`,
  },
  {
    id: 'p-8',
    slug: 'kumo-native-bridge',
    title: 'Kumo Mobile — Native Android Bridge',
    tagline: 'React Native optimizado con puente nativo Kotlin/Java y 75% de cobertura Jest',
    description:
      'Refactorización de app React Native con Hooks y TypeScript estricto, optimización de FlatList/memoización y módulo nativo Android.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/upwork-portfolio/kumo-native-bridge.png', alt: 'Kumo Native Bridge Diagram' },
    stack: ['React Native', 'TypeScript', 'Kotlin / Java', 'React Query', 'Formik', 'Jest'],
    platforms: ['ios', 'android'],
    metrics: [
      { label: 'Tiempo de render', value: '-30%' },
      { label: 'Errores en prod.', value: '-20%' },
      { label: 'Cobertura Jest', value: '75%' },
    ],
    year: 2025,
    client: 'Kumo Soft',
    role: 'React Native Developer',
    status: 'shipped',
    featured: true,
    links: { web: 'https://www.upwork.com/freelancers/~01baaaf5ea00d70988' },
    body: `![Kumo Native Bridge Diagram](/upwork-portfolio/kumo-native-bridge.png)

## El reto

La aplicación móvil presentaba cuellos de botella en listas largas, errores evitables en producción por tipado laxo y formularios complejos acoplados a estado global innecesario. Además, requería comunicación directa con capacidades nativas de Android.

## Qué implementé

### 1. Refactorización y tipado estricto
- Migración de componentes críticos a **React Hooks** y **TypeScript** estricto, logrando una **reducción del 20% en errores en producción**.
- Incorporación de **React Query** para sincronización de datos remotos y **Formik** para validación robusta de formularios.

### 2. Rendimiento en UI e integración nativa
- Optimización de \`FlatList\`, \`React.memo\`, \`useCallback\` y *lazy loading*: **-30% en tiempos de renderizado** y **+15% en velocidad de carga inicial**.
- Integración nativa en Android mediante \`ReactContextBaseJavaModule\` (Kotlin / Java) para exponer funcionalidades del sistema al hilo de JS.

### 3. Cobertura de pruebas con Jest
- Creación de suites unitarias con **Jest**, alcanzando **75% de cobertura** en los módulos más sensibles de la aplicación.`,
  },
  {
    id: 'p-9',
    slug: 'pulsof-rewards-platform',
    title: 'Pulsof — Rewards & Analytics Platform',
    tagline: 'Liderazgo frontend en plataforma de gestión de recompensas con React y Jest',
    description:
      'Sistema web de gestión de recompensas liderado desde el frontend con arquitectura modular en React, Redux y flujos de testing en Jest.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/upwork-portfolio/pulsof-architecture.png', alt: 'Pulsof Architecture Diagram' },
    stack: ['React.js', 'TypeScript', 'Redux', 'RESTful API', 'Jest'],
    platforms: ['web'],
    metrics: [
      { label: 'Rol', value: 'FE Lead' },
      { label: 'Testing CI', value: 'Jest' },
      { label: 'Arquitectura', value: 'SOLID' },
    ],
    year: 2023,
    client: 'Tecclas, inc',
    role: 'Frontend Lead',
    status: 'shipped',
    featured: false,
    links: { web: 'https://www.upwork.com/freelancers/~01baaaf5ea00d70988' },
    body: `![Pulsof Architecture Diagram](/upwork-portfolio/pulsof-architecture.png)

## Contexto

**Pulsof** es una plataforma web para la gestión integral de programas de recompensas. Como **Frontend Lead**, asumí la responsabilidad de la arquitectura en React, la estandarización de calidad y la mentoría de nuevos integrantes del equipo.

## Contribuciones principales

- **Arquitectura Frontend:** Definición de estructura de componentes, manejo de estado con Redux/Context API y consumo limpio de APIs RESTful.
- **Testing automatizado:** Implementación de flujos de pruebas unitarias con **Jest** para validar lógica crítica antes de cada merge.
- **Mentoría y Code Review:** Acompañamiento técnico a desarrolladores que se incorporaban al proyecto, acelerando su productividad sin sacrificar calidad.`,
  },
  {
    id: 'p-1',
    slug: 'pulse-mobility',
    title: 'Pulse Mobility',
    tagline: 'App de micromovilidad con 1.2M de usuarios activos',
    description:
      'App de alquiler de patinetes y bicicletas eléctricas. Mapa en tiempo real, desbloqueo por QR y pagos integrados.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/mobile-wireframe.svg', alt: 'Pulse Mobility App' },
    stack: ['React Native', 'TypeScript', 'Reanimated 3', 'TanStack Query', 'MMKV', 'Mapbox'],
    platforms: ['ios', 'android'],
    metrics: [
      { label: 'Usuarios activos/mes', value: '1.2M' },
      { label: 'Arranque en frío', value: '1.3s' },
      { label: 'Crash-free', value: '99.8%' },
    ],
    year: 2024,
    client: 'Northwind Mobility',
    role: 'Lead Mobile Engineer',
    status: 'shipped',
    featured: true,
    links: { store: 'https://apps.apple.com', web: 'https://example.com' },
    body: `## El problema

La app original arrastraba tres años de decisiones acumuladas: una única store global de Redux con listas de miles de vehículos, mapas renderizados en el hilo de JS y un arranque en frío de **4.1 segundos** en dispositivos de gama media. La valoración en Play Store había caído a 3.1 estrellas, y el 38% de las reseñas negativas mencionaban la lentitud.

## Qué hice

### 1. Medir antes de tocar

Antes de escribir una sola línea instalé \`react-native-performance\` con \`marks\` en cada fase del arranque y un dashboard en Sentry. Descubrimos que el 61% del tiempo de arranque se iba en tres cosas:

- Hidratar la store global con 12.000 vehículos del catálogo.
- Ejecutar migraciones de \`AsyncStorage\` de forma síncrona en el hilo de JS.
- Registrar todos los iconos SVG de la app.

### 2. Mover el estado del servidor fuera del cliente

Sustituí la store global de vehículos por **TanStack Query**. El catálogo dejó de hidratarse: se pedía por viewport con paginación por \`bbox\` y \`staleTime\` de 15 s.

\`\`\`ts
export function useVehicles(bbox: BBox) {
  return useQuery({
    queryKey: ['vehicles', bbox.key],
    queryFn: () => api.vehicles(bbox),
    staleTime: 15_000,
    placeholderData: keepPreviousData,
  });
}
\`\`\`

El estado *de cliente* (sesión, vehículo activo, preferencias) se quedó en **Zustand** con persistencia en **MMKV**, que es síncrono y ~30× más rápido que AsyncStorage.

### 3. Listas y animaciones en el hilo de UI

El panel de "viajes" usaba \`FlatList\` con celdas pesadas. Lo migré a **FlashList** y moví todas las animaciones a **Reanimated 3** con worklets, de forma que ninguna transición dependiera del hilo de JS.

| Antes | Después |
| --- | --- |
| FlatList, 24 fps en scroll rápido | FlashList, 58-60 fps |
| Animaciones en \`Animated\` (JS) | Reanimated 3 (UI thread) |
| 12.000 items en memoria | 40 items por página |

### 4. Arranque diferido

Separé el arranque en *crítico* y *diferible*:

\`\`\`ts
// Crítico: sólo lo que bloquea el primer frame
await Promise.all([hydrateSession(), preloadMapStyle()]);

// Diferible: después del primer render
InteractionManager.runAfterInteractions(() => {
  registerIcons();
  warmUpPaymentSdk();
});
\`\`\`

## Resultado

- Arranque en frío: **4.1 s → 1.3 s** (p75 en gama media).
- Crash-free sessions: **97.4% → 99.8%**.
- Valoración Play Store: **3.1 → 4.6** en cinco meses.
- Coste de renderizado del mapa: −43% de CPU.

## Lo que aprendí

El mayor error de la versión anterior no fue técnico, fue de **modelado**: trataron datos del servidor como estado del cliente. Cuando el catálogo vive en una caché con política de invalidación y no en tu store, media docena de problemas de rendimiento desaparecen sin optimizar nada.`,
  },
  {
    id: 'p-2',
    slug: 'tally-finanzas',
    title: 'Tally',
    tagline: 'Finanzas personales offline-first con cifrado local',
    description:
      'App de finanzas personales que funciona sin conexión. Toda la información se guarda cifrada en el dispositivo.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/fintech-chart.svg', alt: 'Tally Finance App' },
    stack: ['React Native', 'Expo', 'SQLite', 'Drizzle ORM', 'Zustand', 'SQLCipher'],
    platforms: ['ios', 'android'],
    metrics: [
      { label: 'Descargas', value: '180k' },
      { label: 'Rating App Store', value: '4.8' },
      { label: 'Tamaño del bundle', value: '18 MB' },
    ],
    year: 2023,
    client: 'Proyecto propio',
    role: 'Diseño y desarrollo completo',
    status: 'shipped',
    featured: false,
    links: { repo: 'https://github.com', store: 'https://apps.apple.com' },
    body: `## La idea

Tally nació de una frustración concreta: las apps de finanzas personales quieren tus credenciales bancarias. Yo quería una app que **funcionara sin conexión, sin cuenta y sin servidor**, con la sincronización como característica opcional y no como requisito.

## Decisiones de arquitectura

### Offline-first de verdad

La base de datos local es la fuente de verdad. La sincronización es una cola de cambios que se aplica cuando hay red:

\`\`\`ts
type SyncOp =
  | { kind: 'insert'; table: 'transactions'; row: Transaction }
  | { kind: 'update'; table: 'transactions'; id: string; patch: Partial<Transaction> }
  | { kind: 'delete'; table: 'transactions'; id: string };
\`\`\`

Cada operación lleva un \`lamport\` timestamp. En caso de conflicto gana el mayor, y las eliminaciones se resuelven con *tombstones* para que un dispositivo desconectado no resucite filas.

### SQLite con Drizzle, no un ORM pesado

\`\`\`ts
export const transactions = sqliteTable('transactions', {
  id: text('id').primaryKey(),
  amountCents: integer('amount_cents').notNull(),
  categoryId: text('category_id').references(() => categories.id),
  occurredAt: integer('occurred_at').notNull(),
  deletedAt: integer('deleted_at'),
});
\`\`\`

Con Drizzle las consultas siguen siendo SQL, pero tipadas de extremo a extremo. Los agregados mensuales se calculan con una \`view\` materializada y se recalculan sólo cuando cambia el mes.

### Cifrado local

La base de datos se abre con **SQLCipher** y la clave se guarda en el Keychain/Keystore detrás de biometría. Sin Face ID no hay datos.

## Rendimiento

- Lista de movimientos con \`FlashList\` + \`getItemType\` para separar cabeceras de mes.
- Cálculo de gráficos con \`react-native-skia\` en el hilo de UI: 60 fps con 5.000 puntos.
- Bundle final de 18 MB evitando dependencias de más de 200 kB sin justificar.

## Resultado

180.000 descargas orgánicas, 4.8 en App Store, y **cero datos de usuario en servidores** — lo que convirtió el cumplimiento de GDPR en un párrafo en lugar de un proyecto.`,
  },
  {
    id: 'p-3',
    slug: 'atlas-design-system',
    title: 'Atlas Mobile Design System',
    tagline: 'Sistema de diseño móvil usado por 9 productos',
    description:
      'Librería de componentes accesibles y tematizables, con documentación viva y tests de regresión visual.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/design-tokens.svg', alt: 'Atlas Mobile Design System' },
    stack: ['React Native', 'TypeScript', 'Storybook', 'Reanimated 3', 'Detox'],
    platforms: ['ios', 'android', 'web'],
    metrics: [
      { label: 'Componentes', value: '64' },
      { label: 'Productos que lo usan', value: '9' },
      { label: 'Cobertura de tests', value: '94%' },
    ],
    year: 2023,
    client: 'Kite Studio',
    role: 'Arquitecta y maintainer',
    status: 'shipped',
    featured: false,
    links: { repo: 'https://github.com' },
    body: `## Contexto

Nueve productos móviles del estudio, nueve sistemas de botones distintos. Cada nuevo proyecto empezaba copiando carpetas del anterior, y los bugs de accesibilidad se arreglaban nueve veces... o ninguna.

## Diseño de la API

El objetivo era que un componente no pudiera usarse mal. Los tokens viven en un tema tipado:

\`\`\`ts
const theme = createTheme({
  colors: { bg: { base: '#0b1020', raised: '#151a2e' }, accent: { base: '#61dafb' } },
  space: (n: 0 | 1 | 2 | 3 | 4 | 6 | 8) => n * 4,
  radii: { sm: 6, md: 12, full: 999 },
  typography: { body: { fontSize: 15, lineHeight: 22 }, title: { fontSize: 22, lineHeight: 28 } },
});
\`\`\`

\`Button\` no acepta \`style\`. Acepta \`variant\`, \`size\` y \`tone\`, y todo lo demás sale del tema. Si necesitas romper el sistema, existe \`unstyled\` y tiene un comentario explicando que es una decisión consciente.

### Accesibilidad por defecto

Cada componente declara su contrato de accesibilidad y se testea:

\`\`\`tsx
test('el icono decorativo no se anuncia', () => {
  render(<Button icon={<Icon name="plus" />}>Añadir</Button>);
  expect(screen.getByRole('button', { name: 'Añadir' })).toBeTruthy();
  expect(screen.queryByLabelText('plus')).toBeNull();
});
\`\`\`

Reglas que aplicamos sin excepción:

- Área táctil mínima de 44×44 pt (verificada con un test automático de layout).
- Contraste mínimo AA medido en CI con \`axe\` sobre Storybook web.
- \`accessibilityRole\` y \`accessibilityLabel\` obligatorios en los tipos, no opcionales.

## Documentación viva

Storybook con el renderer de React Native más el modo web, de forma que diseño, QA y desarrollo miran la misma URL. Cada PR publica una preview con los *screenshots* de regresión visual de los componentes tocados.

## Impacto

- Time-to-first-screen de un proyecto nuevo: **de 3 semanas a 4 días**.
- Bugs de accesibilidad reportados en producción: **−81%**.
- 64 componentes con 94% de cobertura y cero dependencias de UI de terceros.`,
  },
  {
    id: 'p-4',
    slug: 'orbit-tv',
    title: 'Orbit TV',
    tagline: 'App de streaming para Smart TV y móvil con un solo código',
    description:
      'Cliente de vídeo para Android TV, tvOS y móvil, con reproducción adaptativa y control remoto por D-pad.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/tv-layout.svg', alt: 'Orbit TV Interface' },
    stack: ['React Native', 'react-native-tvos', 'ExoPlayer', 'AVPlayer', 'GraphQL'],
    platforms: ['tv', 'ios', 'android'],
    metrics: [
      { label: 'Sesiones/día', value: '310k' },
      { label: 'Tiempo de buffer', value: '< 400ms' },
      { label: 'Plataformas', value: '3' },
    ],
    year: 2022,
    client: 'Orbit Media',
    role: 'Mobile Architect',
    status: 'shipped',
    featured: false,
    links: { web: 'https://example.com' },
    body: `![Kumo Native Bridge Diagram](/upwork-portfolio/kumo-native-bridge.png)

## El reto

Reescribir un cliente de streaming que existía como tres apps separadas (Android TV, tvOS y móvil) en **una sola base de código** sin perder la sensación nativa del mando a distancia.

## Enfoque

### Un código, tres experiencias

El layout se resuelve con *breakpoints* de dispositivo, no con forks de repositorio:

\`\`\`ts
const { isTV, isTablet } = useDeviceProfile();
return isTV ? <TvHome /> : isTablet ? <TabletHome /> : <PhoneHome />;
\`\`\`

### Navegación con D-pad

El punto crítico fue el foco. React Native no trae gestión de foco para TV, así que implementamos un *focus manager* propio con registro de vecinos geométricos:

\`\`\`ts
registerFocusable(id, { ref, onSelect, neighbors: { left, right, up, down } });
\`\`\`

El resultado es un árbol de foco predecible incluso en carruseles anidados, con restauración de foco al volver de un modal.

### Reproducción

\`ExoPlayer\` en Android y \`AVPlayer\` en iOS/tvOS detrás de una interfaz común:

\`\`\`ts
interface Player {
  load(source: Source): Promise<void>;
  play(): void;
  seek(ms: number): Promise<void>;
  on(event: 'progress' | 'ended' | 'error', cb: (p: Progress) => void): Unsubscribe;
}
\`\`\`

Métricas de *startup time* y *rebuffering* enviadas a un colector propio, con un panel que correlaciona caídas de calidad con versiones concretas.

## Impacto

- Un único equipo y un único roadmap para las tres plataformas.
- 310.000 sesiones diarias con **< 400 ms** de buffer medio.
- Tiempo de entrega de una feature nueva de diseño: de 6 semanas a 9 días.`,
  },
  {
    id: 'p-5',
    slug: 'helios-field-app',
    title: 'Helios Field',
    tagline: 'App de campo offline para instaladores solares',
    description:
      'Herramienta para técnicos en cubiertas sin cobertura: checklist, fotos, firmas y sincronización diferida.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/mobile-wireframe.svg', alt: 'Helios Field App' },
    stack: ['React Native', 'Expo', 'WatermelonDB', 'Vision Camera', 'Zustand'],
    platforms: ['ios', 'android'],
    metrics: [
      { label: 'Partes sin cobertura', value: '62%' },
      { label: 'Tiempo por parte', value: '−35%' },
      { label: 'Fotos por instalación', value: '24' },
    ],
    year: 2022,
    client: 'Helios Energy',
    role: 'Senior Mobile Developer',
    status: 'shipped',
    featured: false,
    links: {},
    body: `## Contexto

Los instaladores de Helios trabajan en tejados, sótanos y polígonos sin cobertura. La app anterior era un formulario web dentro de un WebView que perdía datos al perder la conexión. El 62% de los partes se completaban sin red.

## Solución

### Base de datos reactiva y local

**WatermelonDB** nos dio dos cosas que necesitábamos: consultas reactivas observables y una cola de sincronización integrada.

\`\`\`ts
const parts = database.get<FieldReport>('field_reports')
  .query(Q.where('status', 'pending_sync'))
  .observe();
\`\`\`

### Captura de fotos con compresión en dispositivo

Cada instalación genera unas 24 fotos. Se redimensionan y comprimen antes de encolarse:

- Máximo 1600 px de lado largo.
- Calidad 0.7 en JPEG, ~280 kB por foto.
- Marcado de agua con coordenadas, hora y número de parte.

Subida con reintentos exponenciales y \`resumable upload\` para no repetir 6 MB si se cae a mitad.

### Trabajo con guantes

Detalle poco glamuroso pero decisivo: los técnicos llevan guantes. Botones de 64 pt, confirmaciones con doble toque, y ninguna interacción que requiera *swipe* preciso.

## Resultado

- Tiempo medio por parte: **−35%**.
- Cero pérdidas de datos en 14 meses de uso.
- Adopción del 100% de la plantilla de campo en seis semanas.`,
  },
  {
    id: 'p-6',
    slug: 'riverpod-analytics',
    title: 'Lumen Analytics SDK',
    tagline: 'SDK de analítica ligero escrito como TurboModule',
    description:
      'SDK de eventos con batching en disco, muestreo configurable y menos de 40 kB en el bundle final.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/fintech-chart.svg', alt: 'Lumen Analytics SDK' },
    stack: ['TypeScript', 'TurboModules', 'Kotlin', 'Swift', 'JSI'],
    platforms: ['ios', 'android'],
    metrics: [
      { label: 'Peso en bundle', value: '< 40 kB' },
      { label: 'Overhead por evento', value: '0.03ms' },
      { label: 'Apps integradas', value: '5' },
    ],
    year: 2025,
    client: 'Open source',
    role: 'Autora y maintainer',
    status: 'in-progress',
    featured: false,
    links: { repo: 'https://github.com' },
    body: `## Motivación

Los SDKs de analítica para React Native suelen pesar más de 300 kB y ejecutar trabajo en el hilo de JS en el momento más inoportuno: cuando el usuario interactúa. Lumen resuelve eso llevando la escritura a disco y el batching al lado nativo.

## Diseño

### TurboModule, no bridge clásico

\`\`\`ts
import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  enqueue(eventsJson: string): void;
  flush(): Promise<void>;
  setConfig(configJson: string): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('LumenAnalytics');
\`\`\`

La llamada desde JS no cruza el bridge asíncrono: es JSI, síncrono y sin serialización de más.

### Batching por lotes en disco

Los eventos se escriben primero en un fichero append-only (rápido, sin locking) y un worker nativo los agrupa cada 30 s o cada 50 eventos. Si la app muere, no se pierde nada.

### Muestreo y privacidad

Cada evento declara su clase de dato. El SDK **nunca** envía propiedades de texto libre sin pasar por una lista blanca:

\`\`\`ts
lumen.track('checkout_completed', {
  amount_cents: 4999,
  currency: 'EUR',
  // 'notes' no está en la allowlist: se descarta en el lado nativo
});
\`\`\`

## Estado actual

5 apps en producción, overhead medido de **0.03 ms** por evento y menos de 40 kB añadidos al bundle. Pendiente: soporte para la New Architecture en modo *bridgeless* puro y un panel de depuración en la app.`,
  },
];
