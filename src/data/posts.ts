import type { Post } from '@/types';

export const posts: Post[] = [
  {
    id: 'b-1',
    slug: 'react-native-no-necesita-ser-nativo',
    title: 'React Native no necesita parecer nativo, necesita parecer rápido',
    excerpt:
      'La vieja discusión sobre "si se nota que es React Native" mide lo que no importa. Lo que el usuario percibe es latencia.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/mobile-wireframe.svg', alt: 'React Native performance' },
    tags: ['Opinión', 'Rendimiento', 'Producto'],
    publishedAt: '2025-05-21',
    readingMin: 7,
    likes: 342,
    body: `Cada vez que alguien dice "se nota que esta app está hecha en React Native", me pregunto qué está notando exactamente. Casi nunca es el estilo visual: las apps de Instagram, Discord o Shopify no delatan su stack por su tipografía.

Lo que la gente nota es **latencia**: el retardo entre tocar y ver algo pasar.

## Los tres retardos que sí se sienten

1. **Latencia de respuesta táctil.** Si al pulsar un botón no hay feedback en menos de 100 ms, el cerebro lo registra como "no ha funcionado" y el usuario vuelve a pulsar.
2. **Latencia de navegación.** Si la transición a otra pantalla tarda más de 250 ms en empezar, la app se siente pesada, sin importar cuántos frames por segundo tenga después.
3. **Latencia de scroll.** Un scroll a 45 fps estables se siente mucho mejor que uno a 60 fps con picos de 20.

Ninguno de esos tres problemas es específico de React Native. Los tres aparecen igual en apps nativas mal hechas, y los tres se arreglan en React Native.

## Qué medir en lugar de discutir

Antes de entrar en debates de framework, mira estas métricas:

| Métrica | Objetivo | Herramienta |
| --- | --- | --- |
| Time to interactive en frío | < 2 s en gama media | \`react-native-performance\` |
| Feedback táctil | < 100 ms | Reanimated en UI thread |
| Inicio de transición | < 250 ms | \`react-navigation\` + \`enableScreens\` |
| Frames perdidos en scroll | < 1% | Perf Monitor |
| Crash-free sessions | > 99.5% | Sentry |

Si tu app falla en estas cinco y culpas al framework, estás optimizando la conversación en lugar del producto.

## El sesgo de atribución

Hay un sesgo cognitivo muy cómodo: cuando una app nativa va lenta, el problema es la app; cuando una app de React Native va lenta, el problema es React Native.

La realidad medida en los últimos años de *benchmarks* independientes es que la diferencia de rendimiento entre una app nativa bien hecha y una de React Native bien hecha está dentro del margen que un usuario no percibe en la mayoría de flujos. La diferencia entre una app bien hecha y una mal hecha, en cambio, es brutal, y no depende del framework.

## Cuándo sí importa el código nativo

Hay cuatro escenarios donde bajar a nativo está justificado, y ninguno es "porque React Native es lento":

- **Procesado de vídeo o audio en tiempo real.** Filtros, ecualizadores, captura con efectos.
- **Visión por computador.** Detección de bordes, OCR, realidad aumentada.
- **Criptografía pesada o firmas.** Cuando necesitas hardware seguro.
- **Integración con SDKs de terceros sin wrapper móvil.**

En esos cuatro casos, escribir un TurboModule es la respuesta correcta. Y en los cuatro, el resto de la app sigue siendo React Native.

## La conclusión incómoda

La pregunta "¿se nota que es React Native?" es una forma de evitar la pregunta útil: **"¿hemos medido dónde pierde el usuario el tiempo?"**.

Casi siempre, cuando alguien se queja del framework, el problema real está en una lista sin virtualizar, un estado global mal modelado o una animación en el hilo equivocado. Cosas que se arreglan en una tarde y que ningún cambio de stack habría resuelto.`,
  },
  {
    id: 'b-2',
    slug: 'arquitectura-carpetas-react-native',
    title: 'Cómo estructuro las carpetas de un proyecto React Native en 2025',
    excerpt:
      'Feature-first, no type-first. Por qué "components/", "hooks/" y "utils/" dejan de funcionar a partir del mes tres.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/architecture-nodes.svg', alt: 'React Native folder structure' },
    tags: ['Arquitectura', 'Buenas prácticas'],
    publishedAt: '2025-04-02',
    readingMin: 9,
    likes: 486,
    body: `Todos empezamos igual:

\`\`\`
src/
├── components/
├── hooks/
├── utils/
├── screens/
└── types/
\`\`\`

Es una estructura perfecta para las dos primeras semanas. A partir del mes tres, \`components/\` tiene 60 archivos, nadie sabe qué se puede borrar, y cada feature nueva toca cinco carpetas.

## El problema real

La organización por tipo **no tiene fronteras**. Nada te impide importar \`utils/formatDate\` desde todos los sitios, ni \`components/Button\` desde una pantalla concreta que debería tener el suyo. Sin fronteras, no hay encapsulación, y sin encapsulación no puedes borrar código con seguridad.

## Feature-first

\`\`\`
src/
├── app/                  # arranque, providers, navegación raíz
├── features/
│   ├── auth/
│   │   ├── api.ts
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── screens/
│   │   ├── store.ts
│   │   └── index.ts      # API pública de la feature
│   ├── checkout/
│   └── profile/
├── shared/
│   ├── ui/               # sólo primitivas sin dominio
│   ├── lib/              # utilidades puras
│   └── config/
└── types/
\`\`\`

La regla es simple: **una feature puede importar de \`shared/\` y del \`index.ts\` de otra feature, nunca de sus tripas.**

## Cómo hacerlo cumplir

Una convención que no se verifica se degrada en tres semanas. Usa \`eslint-plugin-boundaries\` o reglas de \`import/no-restricted-paths\`:

\`\`\`js
// .eslintrc.cjs
'import/no-restricted-paths': ['error', {
  zones: [
    { target: './src/features/auth', from: './src/features/checkout', except: ['./index.ts'] },
    { target: './src/features', from: './src/app' },
    { target: './src/shared', from: './src/features' },
  ],
}],
\`\`\`

Esa última línea es la más valiosa: **\`shared/\` no puede depender de ninguna feature**. Si lo hace, deja de ser compartido y se convierte en una dependencia circular esperando su momento.

## Qué va en shared/ y qué no

Criterio: si el código menciona el dominio del negocio, no va en \`shared/\`.

| Va en shared/ | No va en shared/ |
| --- | --- |
| \`Button\`, \`Modal\`, \`TextInput\` | \`CheckoutSummaryCard\` |
| \`formatCurrency\`, \`clamp\` | \`calculateShippingForOrder\` |
| \`useDebouncedValue\` | \`useCart\` |
| Cliente HTTP base | \`ordersApi.list()\` |

## El archivo index.ts como contrato

No es burocracia: es la diferencia entre un refactor de un día y un refactor de un mes.

\`\`\`ts
// src/features/checkout/index.ts
export { CheckoutScreen } from './screens/CheckoutScreen';
export { useCheckout } from './hooks/useCheckout';
export type { Order, PaymentMethod } from './types';
// Nada más. Sin export *.
\`\`\`

\`export *\` es tentador y arruina el contrato: filtra el doble de superficie de API sin intención.

## Los tests siguen la misma estructura

\`\`\`
features/checkout/__tests__/useCheckout.test.ts
\`\`\`

Cuando borras una feature, borras su carpeta y sus tests juntos. Esa propiedad —poder eliminar código con confianza— es la única métrica que demuestra que una arquitectura funciona.

## Migración gradual

Si ya tienes el desastre montado, no reescribas. Migra por *strangler*:

1. Elige la feature que más está cambiando.
2. Crea \`features/<esa>/\` y mueve todo lo suyo.
3. Deja re-exports temporales en las rutas antiguas.
4. Añade la regla de ESLint con \`warn\`.
5. Cuando no queden warnings, pasa la regla a \`error\` y borra los re-exports.

Una feature por sprint, sin ramas gigantes, sin *big bang*.`,
  },
  {
    id: 'b-3',
    slug: 'por-que-abandone-redux',
    title: 'Por qué dejé de meter todo en Redux (y qué uso ahora)',
    excerpt:
      'El 80% de lo que guardábamos en el store era caché de servidor. Moverlo a TanStack Query eliminó 4.000 líneas.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/code-module.svg', alt: 'State management in React' },
    tags: ['Estado', 'Redux', 'TanStack Query'],
    publishedAt: '2025-03-05',
    readingMin: 8,
    likes: 512,
    body: `En 2021 defendía Redux con vehemencia. En 2025 lo uso en exactamente dos de mis proyectos, y solo para estado de cliente complejo. Esta es la historia de por qué.

## El diagnóstico

Hicimos un inventario de nuestra store de Redux en un producto mediano: 47 *slices*, 4.200 líneas de *reducers*, *thunks* y *selectors*. Al clasificar cada pieza:

- **71%** era copia de datos que venían del servidor.
- **18%** era UI transitoria (modales, pasos de un formulario).
- **11%** era estado de cliente genuino (sesión, preferencias, borrador).

Estábamos usando una herramienta de gestión de estado del cliente para resolver un problema de **caché del servidor**. Y la estábamos resolviendo mal: *thunks* manuales, invalidación a mano, indicadores de carga duplicados, y una cantidad impresionante de bugs de datos obsoletos.

## La separación que faltaba

| Tipo de estado | Ejemplos | Herramienta |
| --- | --- | --- |
| Servidor | pedidos, perfil, catálogo | TanStack Query |
| Cliente persistente | sesión, tema, preferencias | Zustand + MMKV |
| Cliente efímero | modal abierto, paso del wizard | \`useState\` / \`useReducer\` |
| Formularios | campos, validación | React Hook Form |

Cuando cada tipo tiene su herramienta, desaparece la mayor parte del código que escribíamos.

## Qué se fue con la migración

\`\`\`ts
// Antes: 40 líneas por recurso, en tres archivos
const fetchOrders = createAsyncThunk('orders/fetch', async (page: number) => {
  const res = await api.orders(page);
  return res.data;
});

const slice = createSlice({
  name: 'orders',
  initialState: { items: [], loading: false, error: null, page: 1 },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchOrders.fulfilled, (s, a) => { s.loading = false; s.items.push(...a.payload); })
      .addCase(fetchOrders.rejected, (s, a) => { s.loading = false; s.error = a.error.message; });
  },
});
\`\`\`

\`\`\`ts
// Después: 8 líneas, con caché, reintentos y deduplicación incluidos
export function useOrders(page: number) {
  return useInfiniteQuery({
    queryKey: ['orders', { page }],
    queryFn: ({ pageParam }) => api.orders(pageParam),
    initialPageParam: 1,
    getNextPageParam: (last) => last.nextPage,
  });
}
\`\`\`

## Lo que aprendí sobre invalidación

El mayor beneficio no fue menos código, fue **dejar de gestionar la obsolescencia yo mismo**. En Redux, cuando algo cambiaba, había que acordarse de re-pedir. Siempre faltaba un sitio.

\`\`\`ts
useMutation({
  mutationFn: api.updateProfile,
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['profile'] }),
});
\`\`\`

Esa línea explícita es mucho menos código que el *thunk* equivalente, y se lee sin contexto.

## Cuándo sigo usando Redux

No es dogma. Redux Toolkit sigue siendo la mejor opción cuando:

- Hay **estado de cliente genuinamente complejo** con muchas interdependencias (un editor colaborativo, por ejemplo).
- Necesitas *time-travel debugging* real y el equipo sabe usarlo.
- Ya tienes una base de código enorme y migrar tiene más riesgo que valor.

Lo que dejé de hacer es meter **datos del servidor** en él.

## El consejo

La pregunta no es "¿qué librería de estado uso?". Es "¿este dato tiene un dueño en el servidor?". Si la respuesta es sí, no es tu estado: es una caché.`,
  },
  {
    id: 'b-4',
    slug: 'entrevistas-tecnicas-moviles',
    title: 'Cómo entrevisto a desarrolladores móviles (y por qué no pido algoritmos)',
    excerpt:
      'Un proceso de 4 horas que evalúa lo que realmente se hace en el trabajo: depurar, decidir y comunicar.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/code-module.svg', alt: 'Mobile technical interviews' },
    tags: ['Carrera', 'Equipo', 'Entrevistas'],
    publishedAt: '2025-01-19',
    readingMin: 6,
    likes: 298,
    body: `He entrevistado a unas 60 personas para puestos móviles. Nunca he necesitado saber si alguien puede invertir un árbol binario en una pizarra.

## Por qué los algoritmos no predicen el desempeño

Un desarrollador móvil pasa su día: leyendo código existente, reproduciendo un bug en un dispositivo concreto, decidiendo entre dos soluciones mediocres, y explicando por qué algo no se puede entregar el viernes. Ninguna de esas actividades se parece a resolver *LeetCode* bajo presión.

Y hay un efecto perverso: los ejercicios de algoritmos **filtran por tiempo de preparación**, no por capacidad. Favorecen a quien tiene tres meses libres para practicar, que no es lo mismo que quien será buen compañero de equipo.

## El proceso que uso

### 1. Conversación de contexto (30 min)

No es una entrevista técnica. Pregunto por el último proyecto: qué construyó, qué decisiones tomó, qué salió mal. Escucho si usa "yo" o "nosotros" cuando habla de logros y si puede explicar el *por qué* de sus decisiones.

### 2. Depuración en vivo (60 min)

Le doy un repositorio pequeño con un bug real y un dispositivo/emulador. Comparto pantalla conmigo. Lo que evalúo:

- ¿Lee los logs o empieza a cambiar código a lo loco?
- ¿Usa la herramienta correcta (React DevTools, profiler, logs nativos)?
- ¿Forma hipótesis y las comprueba, o dispara a todo?
- ¿Pide ayuda o contexto cuando le falta?

Nadie espera que lo resuelva en una hora. Espero ver un método.

### 3. Diseño de solución (45 min)

Un problema abierto: "tenemos que mostrar un feed de 5.000 elementos con imágenes, en Android de gama baja, y necesitamos 60 fps". Sin código.

Evalúo el razonamiento: virtualización, tamaño de imágenes, caché, prefetch, qué mide y cómo. Aquí es donde veo si alguien ha estado de verdad en producción.

### 4. Revisión de código inversa (30 min)

Le doy un PR mío con tres problemas intencionados (una \`useEffect\` con dependencia faltante, una lista sin \`keyExtractor\`, un estado derivado duplicado). Pido un *review* honesto.

Esta prueba es la que mejor correlaciona con el día a día: trabajar sobre código ajeno, ser constructivo y detectar lo importante.

### 5. Conversación con el equipo (30 min)

Sin mí. Solo con quienes serán sus compañeros durante los próximos años. Si el equipo dice que no, no hay contratación.

## Lo que he aprendido

- **Nadie rechaza por no saber una API.** Se rechaza por no saber buscar, por no admitir que no se sabe, o por comunicar mal.
- **El take-home de 8 horas penaliza a quien tiene hijos.** Prefiero 60 minutos en vivo: es más incómodo para mí y mejor señal.
- **La persona candidata también evalúa.** Cuento los problemas reales del equipo. Si eso la espanta, mejor ahora.

## Para quien está buscando

Practica contar tus decisiones en voz alta. Prepara tres historias: un bug difícil, una decisión técnica con *trade-offs*, y un conflicto de equipo que resolviste. Eso vale más que cualquier lista de frameworks memorizada.`,
  },
  {
    id: 'b-5',
    slug: 'accesibilidad-movil-deuda-tecnica',
    title: 'La accesibilidad móvil es deuda técnica que nadie pone en el backlog',
    excerpt:
      'Un 15% de tus usuarios tiene alguna discapacidad. Ignorarlo no es un descuido estético, es excluir clientes.',
    cover: { from: '#f8fafc', to: '#f8fafc', icon: '', image: '/covers/design-tokens.svg', alt: 'Mobile accessibility' },
    tags: ['Accesibilidad', 'Calidad', 'Producto'],
    publishedAt: '2024-11-28',
    readingMin: 7,
    likes: 401,
    body: `VoiceOver en iOS y TalkBack en Android no son opcionales. Son la única interfaz para un porcentaje considerable de usuarios, y una mejora enorme para todos los demás.

## Por qué nunca entra al backlog

Porque no se ve en las demos. Nadie manda un ticket diciendo "con VoiceOver no puedo comprar". Se va, en silencio, a la competencia.

Y porque se percibe como un trabajo grande. No lo es: el 80% del impacto viene de cuatro cosas.

## Los cuatro arreglos que dan el 80%

### 1. Etiquetas semánticas correctas

\`\`\`tsx
// ❌ VoiceOver dice: "botón"
<Pressable onPress={addToCart}>
  <Icon name="cart-plus" />
</Pressable>

// ✅ VoiceOver dice: "Añadir al carrito, botón"
<Pressable onPress={addToCart} accessibilityRole="button" accessibilityLabel="Añadir al carrito">
  <Icon name="cart-plus" accessibilityElementsHidden />
</Pressable>
\`\`\`

### 2. Estados de formulario anunciados

\`\`\`tsx
<TextInput
  accessibilityLabel="Correo electrónico"
  accessibilityHint="Introduce tu correo de registro"
  accessibilityState={{ disabled: isSubmitting }}
  accessibilityInvalid={!!error}
/>
\`\`\`

Sin \`accessibilityInvalid\`, una persona ciega envía el formulario mil veces sin saber por qué falla.

### 3. Áreas táctiles de 44×44 pt

No es solo accesibilidad: es usabilidad básica. Los dedos no son punteros de 3 píxeles.

\`\`\`tsx
const HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 };

<Pressable hitSlop={HIT_SLOP} style={{ width: 28, height: 28 }} />
\`\`\`

### 4. Contraste real, medido

Mínimo 4.5:1 para texto normal, 3:1 para texto grande. Se verifica en CI, no a ojo:

\`\`\`ts
import { contrast } from 'color-contrast-audit';

const ratio = contrast(theme.colors.textBase, theme.colors.bgBase);
expect(ratio).toBeGreaterThanOrEqual(4.5);
\`\`\`

## Cómo meterlo en CI

\`\`\`ts
// __tests__/a11y.test.tsx
test.each(screens)('%s no tiene violaciones de accesibilidad', async (Screen) => {
  const tree = render(<Screen />);
  expect(await axe(tree.toJSON())).toHaveNoViolations();
});
\`\`\`

Con \`jest-axe\` o \`@axe-core/react-native\`, la accesibilidad deja de depender de la buena voluntad y pasa a ser un requisito que rompe el build.

## El argumento de negocio

- El 15% de la población mundial tiene alguna discapacidad.
- La accesibilidad mejora la experiencia para todos: subtítulos, contraste, navegación por teclado.
- En sectores regulados (banca, sanidad, sector público) es obligación legal.
- Un buen árbol de accesibilidad hace que tus tests E2E sean mucho más estables.

## Empieza hoy

Haz esto en tu próxima *feature*: pon el lector de pantalla, cierra los ojos y completa el flujo. Vas a encontrar tres problemas en diez minutos. Arréglalos y añade el test. Repite cada sprint.

Así, en un trimestre, tienes accesibilidad sin haber hecho un proyecto de accesibilidad.`,
  },
];
