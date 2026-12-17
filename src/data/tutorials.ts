import type { Tutorial } from '@/types';

export const tutorials: Tutorial[] = [
  {
    id: 'tu-1',
    slug: 'reanimated-3-gesto-arrastre',
    title: 'Reanimated 3: gestos de arrastre a 60 fps sin tocar el hilo de JS',
    excerpt:
      'Construye un carrusel arrastrable con worklets, snap points y física de muelle. Medimos el coste real de cada enfoque.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/mobile-wireframe.svg', alt: 'Reanimated 3 gestures' },
    level: 'intermedio',
    durationMin: 34,
    tags: ['Reanimated', 'Animaciones', 'Rendimiento'],
    publishedAt: '2025-04-18',
    updatedAt: '2025-05-02',
    views: 18420,
    likes: 612,
    videoUrl: 'https://youtube.com',
    premium: false,
    body: `## Qué vas a construir

Un carrusel de tarjetas arrastrable que responde al dedo en el hilo de UI, con *snap* a la tarjeta más cercana y efecto de muelle. Al final medimos el coste con el profiler y comparamos contra la implementación con \`Animated\`.

## Por qué importa el hilo correcto

Cada frame que depende del hilo de JS compite con tu lógica de negocio. Cuando el hilo de JS está ocupado —parseando una respuesta de red, por ejemplo— tu animación se congela. Con **Reanimated 3** la animación vive en el hilo de UI, así que el hilo de JS puede bloquearse 200 ms sin que el usuario note nada.

## La base: un worklet de arrastre

\`\`\`tsx
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';

const CARD_WIDTH = 280;
const GAP = 16;

export function Carousel({ items, onIndexChange }: Props) {
  const offset = useSharedValue(0);
  const start = useSharedValue(0);

  const pan = Gesture.Pan()
    .onBegin(() => {
      start.value = offset.value;
    })
    .onUpdate((e) => {
      offset.value = start.value + e.translationX;
    })
    .onEnd((e) => {
      const projected = offset.value + e.velocityX * 0.2;
      const index = Math.round(-projected / (CARD_WIDTH + GAP));
      const clamped = Math.max(0, Math.min(items.length - 1, index));
      offset.value = withSpring(-clamped * (CARD_WIDTH + GAP), {
        damping: 18,
        stiffness: 180,
        mass: 0.8,
      });
      runOnJS(onIndexChange)(clamped);
    });

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[{ flexDirection: 'row', gap: GAP }, style]}>
        {items.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </Animated.View>
    </GestureDetector>
  );
}
\`\`\`

### Los tres detalles que casi todo el mundo olvida

1. **\`runOnJS\` para efectos externos.** \`onIndexChange\` es una función de JS normal: llamarla dentro del worklet revienta. \`runOnJS\` la marshalea al hilo de JS.
2. **\`start.value\` en \`onBegin\`, no en el closure.** Si lees \`offset.value\` de una variable capturada, lees un valor congelado del render.
3. **Proyección de velocidad.** Sin \`velocityX\` el carrusel se siente "pegajoso": hay que arrastrar mucho para pasar de tarjeta.

## El efecto de muelle correcto

\`withSpring\` no es decoración: es lo que hace que la interacción se sienta física. Los parámetros que funcionan bien en móvil:

| Parámetro | Valor | Por qué |
| --- | --- | --- |
| \`damping\` | 18 | Suficiente amortiguación sin rebote excesivo |
| \`stiffness\` | 180 | Respuesta rápida pero no nerviosa |
| \`mass\` | 0.8 | Sensación de tarjeta "ligera" |

## Medir, no adivinar

Activa el monitor de rendimiento en desarrollo y observa el *UI thread* al arrastrar:

\`\`\`sh
# iOS: Cmd+D → Perf Monitor
# Android: Cmd+M → Show Perf Monitor
\`\`\`

Un carrusel bien hecho mantiene el *UI thread* por debajo de 8 ms por frame. Si ves picos de 30 ms al arrastrar, casi siempre es porque estás leyendo estado de React dentro del worklet.

## Siguiente paso

Añade paginación infinita reciclando posiciones: cuando \`index > items.length - 3\`, reordena el array en JS y ajusta \`offset\` sin animación para que el usuario no lo note.`,
  },
  {
    id: 'tu-2',
    slug: 'flashlist-vs-flatlist',
    title: 'FlashList vs FlatList: cuándo cambiar y cuándo no',
    excerpt:
      'Benchmark reproducible con 10.000 items, imágenes y celdas altas. Incluye el profiler y los números en gama baja.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/fintech-chart.svg', alt: 'FlashList vs FlatList' },
    level: 'intermedio',
    durationMin: 22,
    tags: ['Rendimiento', 'Listas'],
    publishedAt: '2025-03-27',
    views: 12034,
    likes: 421,
    premium: false,
    body: `## El titular honesto

\`FlashList\` no es "FlatList pero mejor". Es una implementación distinta con un modelo de reciclaje que brilla con listas muy largas y **puede ir peor** si tu caso no encaja.

## Cómo funciona el reciclaje

FlatList *monta y desmonta* celdas. FlashList **reutiliza** instancias de componente, como hace \`RecyclerView\` en Android. El beneficio es no pagar el coste de montar árboles de componentes; el precio es que debes ser cuidadoso con el estado.

\`\`\`tsx
<FlashList
  data={transactions}
  renderItem={({ item }) => <Row item={item} />}
  estimatedItemSize={72}
  getItemType={(item) => item.kind}
  keyExtractor={(item) => item.id}
/>
\`\`\`

### La regla que no se puede romper

Como las celdas se reciclan, **el estado local dentro de una celda se filtra a otro item**. Esto está mal:

\`\`\`tsx
function Row({ item }: { item: Tx }) {
  const [expanded, setExpanded] = useState(false); // ❌ se recicla
  // ...
}
\`\`\`

Y esto está bien: el estado vive arriba, indexado por id.

\`\`\`tsx
function List({ txs }: { txs: Tx[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  return (
    <FlashList
      data={txs}
      renderItem={({ item }) => (
        <Row item={item} expanded={item.id === expandedId} onToggle={setExpandedId} />
      )}
      estimatedItemSize={72}
    />
  );
}
\`\`\`

## Benchmark

Medido en un Pixel 4a (gama media, el dispositivo que importa), release build, 10.000 filas, celdas de 72 px con imagen de avatar.

| Escenario | FlatList | FlashList |
| --- | --- | --- |
| Scroll rápido, fps p5 | 31 | 57 |
| Scroll rápido, fps p50 | 48 | 60 |
| Memoria pico | 412 MB | 168 MB |
| Tiempo hasta primer render | 210 ms | 340 ms |
| 200 items | 60 fps | 60 fps |

Fíjate en la última fila: **con listas cortas FlashList arranca más tarde**. Ese coste inicial de ~130 ms viene de la fase de estimación de tamaños.

## Cuándo no usar FlashList

- Listas de menos de ~50 items con celdas ligeras.
- Listas donde cada celda tiene estado local complejo (editores en línea, por ejemplo).
- Listas horizontales anidadas dentro de verticales, sin \`getItemType\` bien definido.

## Checklist de migración

1. Mueve todo el estado de celda al contenedor.
2. Define \`estimatedItemSize\` realista; mide con \`onLayout\` si las celdas varían.
3. Añade \`getItemType\` si mezclas tipos de fila distintos.
4. Comprueba \`keyExtractor\` con ids **estables**.
5. Verifica el *time-to-first-render*: si empeora, puede que tu lista no lo necesite.`,
  },
  {
    id: 'tu-3',
    slug: 'turbomodule-desde-cero',
    title: 'Tu primer TurboModule desde cero (Kotlin + Swift)',
    excerpt:
      'Escribe código nativo invocable desde JS de forma síncrona, con tipos generados por Codegen y tests en Jest.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/code-module.svg', alt: 'TurboModule Kotlin & Swift' },
    level: 'avanzado',
    durationMin: 58,
    tags: ['New Architecture', 'Nativo', 'TurboModules'],
    publishedAt: '2025-05-09',
    views: 8210,
    likes: 388,
    premium: true,
    body: `## Requisitos

- React Native 0.76 o superior con New Architecture habilitada.
- Android Studio y Xcode configurados.
- Ganas de leer errores de Codegen: los vas a ver.

## Qué vamos a construir

Un módulo \`DeviceThermal\` que expone el estado térmico del dispositivo de forma **síncrona** desde JS. Un caso donde el bridge asíncrono clásico sería un desperdicio.

### 1. El spec en TypeScript

Codegen lee este archivo y genera las interfaces nativas.

\`\`\`ts
// src/NativeDeviceThermal.ts
import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  /** Síncrono: se resuelve en el hilo de JS vía JSI. */
  getThermalState(): string;
  readonly isSupported: boolean;
  addListener(eventName: string): void;
  removeListeners(count: number): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('DeviceThermal');
\`\`\`

### 2. Declarar el módulo en package.json

\`\`\`json
{
  "codegenConfig": {
    "name": "DeviceThermalSpec",
    "type": "modules",
    "jsSrcsDir": "src",
    "android": { "javaPackageName": "com.acme.thermal" }
  }
}
\`\`\`

### 3. Implementación en Kotlin

\`\`\`kotlin
class DeviceThermalModule(reactContext: ReactApplicationContext) :
  NativeDeviceThermalSpec(reactContext) {

  override fun getName() = NAME

  override fun getThermalState(): String {
    val power = reactContext.getSystemService(Context.POWER_SERVICE) as PowerManager
    return when (power.currentThermalStatus) {
      PowerManager.THERMAL_STATUS_NONE -> "nominal"
      PowerManager.THERMAL_STATUS_LIGHT,
      PowerManager.THERMAL_STATUS_MODERATE -> "fair"
      PowerManager.THERMAL_STATUS_SEVERE -> "serious"
      else -> "critical"
    }
  }

  override val isSupported: Boolean
    get() = Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q

  companion object { const val NAME = "DeviceThermal" }
}
\`\`\`

### 4. Implementación en Swift

\`\`\`swift
@objc(DeviceThermal)
final class DeviceThermal: NSObject, NativeDeviceThermalSpec {
  func getThermalState() -> String {
    switch ProcessInfo.processInfo.thermalState {
    case .nominal: return "nominal"
    case .fair: return "fair"
    case .serious: return "serious"
    case .critical: return "critical"
    @unknown default: return "unknown"
    }
  }

  var isSupported: Bool { true }

  func addListener(_ eventName: String) {}
  func removeListeners(_ count: Double) {}
}
\`\`\`

### 5. Usarlo desde JS

\`\`\`ts
import DeviceThermal from './src/NativeDeviceThermal';

if (DeviceThermal.isSupported && DeviceThermal.getThermalState() !== 'nominal') {
  reduceAnimationFidelity();
}
\`\`\`

## Los errores que vas a cometer

- **Olvidar \`getName()\`**: el módulo no aparece y el error no dice por qué.
- **Añadir parámetros opcionales**: Codegen es estricto, evita \`?\` en el spec.
- **Llamar a métodos síncronos en el arranque**: un JSI call antes de que el runtime esté listo cuelga la app.
- **No implementar \`addListener\`/\`removeListeners\`**: son obligatorios en el spec si emites eventos.

## Tests

\`\`\`ts
jest.mock('./src/NativeDeviceThermal', () => ({
  __esModule: true,
  default: { isSupported: true, getThermalState: jest.fn(() => 'serious') },
}));

test('baja la fidelidad con calor severo', () => {
  const { result } = renderHook(useFidelity);
  expect(result.current).toBe('low');
});
\`\`\`

## Recursos del tutorial

- Repositorio con el módulo completo y CI configurado.
- Plantilla de \`podspec\` y \`build.gradle\` listos para publicar en npm.
- Checklist de compatibilidad con modo *bridgeless*.`,
  },
  {
    id: 'tu-4',
    slug: 'testing-e2e-maestro',
    title: 'E2E sin sufrimiento: Maestro para flujos críticos',
    excerpt:
      'Configura tests de extremo a extremo legibles en YAML, estables en CI y útiles el primer día.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/architecture-nodes.svg', alt: 'Testing E2E Maestro' },
    level: 'intermedio',
    durationMin: 41,
    tags: ['Testing', 'CI/CD', 'Maestro'],
    publishedAt: '2025-02-14',
    views: 9760,
    likes: 302,
    premium: true,
    body: `## Por qué Maestro y no Detox

Detox es más potente y más frágil. Si tu equipo no tiene una persona dedicada a mantener la suite E2E, Detox se convierte en un cementerio de tests desactivados. **Maestro** prioriza legibilidad y tolerancia a cambios de UI.

## Estructura de un flujo

\`\`\`yaml
# .maestro/login.yaml
appId: com.acme.app
---
- launchApp:
    clearState: true
- tapOn: "Correo electrónico"
- inputText: "demo@acme.com"
- tapOn: "Contraseña"
- inputText: "demo1234"
- tapOn: "Entrar"
- assertVisible: "Hola, Demo"
- takeScreenshot: "home-logged-in"
\`\`\`

Eso es todo. Sin page objects, sin esperas explícitas raras, sin \`waitFor\`.

## Los cinco flujos que sí merecen un test E2E

No conviertas el E2E en tu suite principal. Cubre el dinero y la sesión:

1. Registro completo hasta el primer uso real.
2. Login y persistencia de sesión tras reiniciar la app.
3. Flujo de pago hasta la confirmación.
4. Recuperación de contraseña.
5. Migración de datos tras una actualización de versión.

Todo lo demás son tests de integración con RNTL, que corren en 2 segundos en lugar de 90.

## Estabilizar en CI

\`\`\`yaml
- name: E2E
  run: |
    maestro test .maestro/ --format junit --output report.xml
  env:
    MAESTRO_DRIVER_STARTUP_TIMEOUT: "120000"
\`\`\`

### Reglas anti-flakiness

- \`testID\` en todos los elementos que se tocan; nunca busques por texto que un copywriter puede cambiar.
- \`clearState: true\` al inicio de cada flujo: el estado compartido es la primera causa de flakes.
- Corre en emulador con **animaciones desactivadas**.
- Nunca dependas de datos de producción: apunta a un backend de *staging* con *seed* fijo.

## Secretos y datos de prueba

Guarda credenciales en variables de entorno del runner y pásalas con \`--env\`:

\`\`\`sh
maestro test .maestro/login.yaml --env USER=$E2E_USER --env PASS=$E2E_PASS
\`\`\`

## Cobertura medida

En mi experiencia, una suite de 5 flujos E2E más 200 tests de integración detecta el 90% de los bugs de release, con un tiempo de CI de 11 minutos en lugar de los 40 que teníamos con Detox.`,
  },
  {
    id: 'tu-5',
    slug: 'ota-updates-seguras',
    title: 'Actualizaciones OTA seguras: canales, rollback y feature flags',
    excerpt:
      'Publica sin revisión de la store sin romper a tus usuarios. Estrategia de canales, versionado y kill switch.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/architecture-nodes.svg', alt: 'OTA Updates' },
    level: 'avanzado',
    durationMin: 37,
    tags: ['Expo EAS', 'CI/CD', 'Release'],
    publishedAt: '2025-01-30',
    views: 6480,
    likes: 244,
    premium: true,
    body: `## La regla de oro

Una actualización OTA **solo puede contener JavaScript y assets**. Si tocas código nativo, dependencias nativas o el runtime, necesitas un binario nuevo y revisión de la store. Entender esto evita el 90% de los incidentes.

## Canales por audiencia

\`\`\`json
// eas.json
{
  "build": {
    "production": { "channel": "production" },
    "preview": { "channel": "preview" },
    "internal": { "channel": "internal" }
  }
}
\`\`\`

Flujo de publicación:

\`\`\`sh
# 1. Interno, para el equipo
eas update --channel internal --message "flags de checkout"

# 2. Promoción al 5% de usuarios reales
eas update --channel preview --message "canary checkout"

# 3. Producción
eas update --channel production --message "checkout v2"
\`\`\`

## Rollback en un comando

\`\`\`sh
eas update:republish --channel production --group <id-anterior>
\`\`\`

Y no esperes al peor caso: define un **kill switch** remoto desde el día uno.

\`\`\`ts
const flags = useRemoteFlags();
if (flags.checkoutV2 === false) return <LegacyCheckout />;
return <CheckoutV2 />;
\`\`\`

Con eso, un bug crítico se desactiva en 30 segundos sin publicar nada.

## Compatibilidad de runtime

Cada update declara el \`runtimeVersion\` del binario al que aplica. Un usuario con la app vieja nunca recibe el JS nuevo:

\`\`\`json
{ "runtimeVersion": { "policy": "appVersion" } }
\`\`\`

Si no haces esto, un usuario con la versión 2.1 recibirá código que asume APIs nativas que no tiene, y crashea al arrancar. Sin posibilidad de recuperarse.

## Observabilidad obligatoria

Antes de promocionar comprueba, en este orden:

1. *Crash-free sessions* del canal canary ≥ 99.5%.
2. Tasa de errores JS en Sentry sin regresiones.
3. Métrica de negocio (conversión, por ejemplo) sin caída.
4. Al menos 30 minutos de datos con tráfico real.

## Checklist de release OTA

- [ ] ¿Solo ha cambiado JS/assets?
- [ ] ¿\`runtimeVersion\` coincide con el binario en producción?
- [ ] ¿Hay kill switch para lo nuevo?
- [ ] ¿Tenemos el \`group id\` anterior a mano para revertir?
- [ ] ¿Hay alguien mirando métricas durante 30 minutos?`,
  },
  {
    id: 'tu-6',
    slug: 'monorepo-expo-shared',
    title: 'Monorepo con Expo: app móvil, web y paquete compartido',
    excerpt:
      'Estructura con pnpm workspaces, TypeScript project references y publicación de paquetes internos sin publicar en npm.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/design-tokens.svg', alt: 'Monorepo Expo' },
    level: 'avanzado',
    durationMin: 46,
    tags: ['Monorepo', 'Expo', 'Tooling'],
    publishedAt: '2024-12-11',
    views: 15420,
    likes: 507,
    premium: false,
    body: `## La estructura

\`\`\`
acme/
├── apps/
│   ├── mobile/        # Expo + React Native
│   └── web/           # Vite + React
├── packages/
│   ├── ui/            # componentes compartidos (RN + web)
│   ├── api-client/    # tipos y cliente tipado
│   └── tsconfig/      # configuración compartida
├── pnpm-workspace.yaml
└── package.json
\`\`\`

## pnpm workspaces

\`\`\`yaml
# pnpm-workspace.yaml
packages:
  - 'apps/*'
  - 'packages/*'
\`\`\`

\`\`\`json
// apps/mobile/package.json
{
  "dependencies": {
    "@acme/ui": "workspace:*",
    "@acme/api-client": "workspace:*"
  }
}
\`\`\`

\`workspace:*\` garantiza enlace local. Esto último es importante: los enlaces simbólicos de pnpm en Metro necesitan \`node-linker=hoisted\` o una configuración de \`watchFolders\` explícita.

## Metro en monorepo

\`\`\`js
// apps/mobile/metro.config.js
const { getDefaultConfig } = require('expo/metro-config');
const path = require('node:path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);
config.watchFolders = [workspaceRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];
config.resolver.disableHierarchicalLookup = true;

module.exports = config;
\`\`\`

## Componentes compartidos entre RN y web

La clave es no importar de \`react-native\` directamente en el paquete. Usa \`react-native-web\` en el alias de la app web y escribe código con primitivas comunes:

\`\`\`tsx
// packages/ui/src/Button.tsx
import { Pressable, Text, View } from 'react-native';

export function Button({ label, onPress }: Props) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button">
      <View><Text>{label}</Text></View>
    </Pressable>
  );
}
\`\`\`

En la app web, Vite resuelve \`react-native\` → \`react-native-web\`:

\`\`\`ts
// apps/web/vite.config.ts
resolve: { alias: { 'react-native': 'react-native-web' } }
\`\`\`

## TypeScript project references

\`\`\`json
// apps/mobile/tsconfig.json
{ "extends": "@acme/tsconfig/react-native.json",
  "references": [{ "path": "../../packages/ui" }] }
\`\`\`

Con referencias, \`tsc -b\` compila el grafo en orden y el editor te da tipos del paquete sin haberlo compilado antes a mano.

## Errores clásicos

| Síntoma | Causa | Solución |
| --- | --- | --- |
| \`Unable to resolve module @acme/ui\` | Metro no ve el workspace | \`watchFolders\` + \`nodeModulesPaths\` |
| Dos copias de React | Hoisting agresivo | \`resolutions\`/\`overrides\` en el root |
| Tipos obsoletos tras editar el paquete | Falta \`--watch\` | \`tsc -b --watch\` en terminal aparte |
| CI lento | Se instala y compila todo | Cachear pnpm store y usar \`--filter\` |

## CI con filtros

\`\`\`sh
pnpm --filter @acme/ui... build   # sólo lo afectado y sus dependientes
\`\`\`

Ese comando redujo nuestro CI de 14 a 4 minutos.`,
  },
];
