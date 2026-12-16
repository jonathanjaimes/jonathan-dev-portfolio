import type { Plan, Profile } from '@/types';

/** Datos del desarrollador. Sustituye por los tuyos y el sitio entero se actualiza. */
export const profile: Profile = {
  name: 'Jonathan Jaimes',
  role: 'Senior Frontend & React Native Developer',
  headline: 'Construyo apps móviles y web que escalan en producción.',
  availability: 'Disponible para proyectos freelance · 30+ hrs/sem',
  location: 'Colombia · Remoto',
  email: 'hola@jonathan.dev',
  bio: 'Desarrollador Senior Frontend y Móvil con 5+ años de experiencia en React.js, React Native y TypeScript. Especialista en rendimiento, integración nativa Android (Kotlin/Java) y arquitecturas limpias con pruebas unitarias.',
  longBio: `Llevo más de 5 años diseñando y manteniendo aplicaciones web y móviles en producción con **React.js**, **React Native** y **TypeScript** estricto para empresas fintech, educativas y plataformas SaaS como **Wompi**, **Kumo Soft** y **Tecclas, inc**.

Mi enfoque combina **rendimiento medible** (optimización de \`FlatList\`, \`React.memo\`, \`useCallback\` y *lazy loading* con mejoras de hasta 30% en tiempos de renderizado), **integración nativa en Android** mediante \`ReactContextBaseJavaModule\` en Kotlin/Java, y **calidad verificable** con suites de pruebas unitarias en Jest (75%+ de cobertura en módulos críticos).

Actualmente también expando mi stack hacia el desarrollo backend con **Go (Golang)** y servicios en la nube (**AWS**), manteniendo siempre principios SOLID y una comunicación directa con equipos de producto.`,
  stats: [
    { label: 'Años de experiencia', value: '5+' },
    { label: 'Reducción en render', value: '-30%' },
    { label: 'Errores en prod.', value: '-20%' },
    { label: 'Cobertura Jest', value: '75%+' },
  ],
  socials: [
    { label: 'Upwork', url: 'https://www.upwork.com/freelancers/~01baaaf5ea00d70988', icon: 'briefcase' },
    { label: 'GitHub', url: 'https://github.com/jonathanjaimes', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jonjaimesmoreno/', icon: 'linkedin' },
  ],
  skillGroups: [
    {
      id: 'mobile',
      title: 'React Native & Móvil',
      items: [
        { name: 'React Native', level: 95 },
        { name: 'TypeScript (strict)', level: 94 },
        { name: 'FlatList / React.memo / Rendimiento', level: 92 },
        { name: 'Android Nativo (Kotlin / Java Bridges)', level: 82 },
        { name: 'React Query & Formik', level: 88 },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend Web',
      items: [
        { name: 'React.js', level: 96 },
        { name: 'Next.js', level: 88 },
        { name: 'Vue.js', level: 82 },
        { name: 'HTML5 / CSS3 / Responsive Design', level: 92 },
      ],
    },
    {
      id: 'state',
      title: 'Estado, APIs & Cloud',
      items: [
        { name: 'Redux / Context API / useReducer', level: 92 },
        { name: 'RESTful APIs', level: 90 },
        { name: 'AWS Cloud Services', level: 78 },
        { name: 'Golang (Backend)', level: 68 },
      ],
    },
    {
      id: 'quality',
      title: 'Calidad y arquitectura',
      items: [
        { name: 'Jest + Testing Library', level: 88 },
        { name: 'Principios SOLID & Clean Code', level: 90 },
        { name: 'Git & Code Review', level: 92 },
        { name: 'Metodologías Ágiles / Mentoring', level: 88 },
      ],
    },
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Kumo Soft',
      role: 'React Native Developer',
      period: 'Abr 2025 — Jul 2025',
      location: 'Remoto',
      summary:
        'Refactorización de módulos móviles críticos, optimización de rendimiento y cobertura de pruebas unitarias en React Native.',
      highlights: [
        'Refactoricé componentes críticos con React Hooks y TypeScript, reduciendo un 20% los errores en producción.',
        'Apliqué memoización y lazy loading para mejorar un 15% la velocidad de carga inicial.',
        'Integré React Query y Formik para manejo de estado remoto y formularios complejos.',
        'Implementé pruebas unitarias con Jest alcanzando 75% de cobertura en módulos sensibles.',
      ],
      stack: ['React Native', 'TypeScript', 'React Query', 'Formik', 'Jest'],
    },
    {
      id: 'exp-2',
      company: 'Wompi',
      role: 'Frontend Developer',
      period: 'Jun 2023 — Abr 2025',
      location: 'Colombia · Remoto',
      summary:
        'Desarrollo de aplicaciones web y móviles escalables para ecosistema fintech, integrando servicios cloud en AWS.',
      highlights: [
        'Construí interfaces escalables en React, Next.js, Vue.js y React Native.',
        'Traduje historias de usuario de Product Owners en entregas técnicas limpias y mantenibles.',
        'Integré servicios cloud de AWS y diagnostiqué incidencias críticas en producción.',
        'Consolidé pruebas unitarias para proteger flujos de negocio de alta sensibilidad.',
      ],
      stack: ['React', 'Next.js', 'Vue.js', 'React Native', 'AWS', 'TypeScript'],
    },
    {
      id: 'exp-3',
      company: 'Tecclas, inc',
      role: 'React Developer (Frontend Lead)',
      period: 'Ene 2022 — Jun 2023',
      location: 'Remoto',
      summary:
        'Liderazgo frontend en Pulsof, plataforma web de gestión de recompensas construida en React.',
      highlights: [
        'Lideré la arquitectura frontend de Pulsof en React con foco en mantenibilidad.',
        'Mentoricé a nuevos desarrolladores e impulsé buenas prácticas de código.',
        'Implementé flujos de pruebas unitarias con Jest integrados al ciclo de entrega.',
      ],
      stack: ['React', 'TypeScript', 'Redux', 'Jest', 'RESTful API'],
    },
    {
      id: 'exp-4',
      company: 'Kumo Soft',
      role: 'React Developer',
      period: 'Feb 2020 — Feb 2022',
      location: 'Remoto',
      summary:
        'Mantenimiento y evolución de plataforma educativa en React, introduciendo cultura de testing y mentoría.',
      highlights: [
        'Evolucioné funcionalidades clave de la plataforma educativa manteniendo estabilidad en producción.',
        'Introduje pruebas unitarias en el flujo de desarrollo y mentoricé a desarrolladores junior.',
      ],
      stack: ['React', 'JavaScript', 'CSS3', 'HTML5', 'Jest'],
    },
  ],
  testimonials: [
    {
      id: 't-1',
      quote:
        'Jonathan optimizó nuestros flujos críticos en React Native con TypeScript estricto y pruebas en Jest, reduciendo errores en producción de forma medible.',
      author: 'Equipo de Ingeniería',
      role: 'Mobile Squad',
      company: 'Kumo Soft',
      avatarInitials: 'KS',
    },
    {
      id: 't-2',
      quote:
        'Su dominio entre React, Next.js, Vue y React Native nos permitió entregar funcionalidades complejas alineadas con producto y servicios AWS sin fricción.',
      author: 'Área de Producto',
      role: 'Fintech Delivery',
      company: 'Wompi',
      avatarInitials: 'WP',
    },
    {
      id: 't-3',
      quote:
        'Como Frontend Lead en Pulsof, estableció estándares claros de React y Jest que aceleraron la incorporación de nuevos desarrolladores.',
      author: 'Liderazgo Técnico',
      role: 'Platform Team',
      company: 'Tecclas, inc',
      avatarInitials: 'TC',
    },
  ],
};

/** Planes de suscripción del área privada. */
export const plans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'mes',
    tagline: 'Para explorar el contenido público.',
    features: [
      'Acceso a todo el blog',
      'Tutoriales públicos completos',
      'Newsletter mensual',
      'Repositorio de snippets básico',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 19,
    interval: 'mes',
    tagline: 'El stack completo de un dev móvil profesional.',
    highlighted: true,
    features: [
      'Todos los tutoriales, incluidos los premium',
      'Cursos en vídeo con código fuente',
      'Starter kits y plantillas listas para producción',
      'Sesión mensual de Q&A en directo',
      'Acceso al Discord privado',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    price: 59,
    interval: 'mes',
    tagline: 'Para equipos que quieren subir el nivel móvil.',
    features: [
      'Todo lo de Pro para 5 asientos',
      'Revisión de arquitectura trimestral',
      'Ruta de aprendizaje personalizada',
      'Licencia comercial de las plantillas',
    ],
  },
];
