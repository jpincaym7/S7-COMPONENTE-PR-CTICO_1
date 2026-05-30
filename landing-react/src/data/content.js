

export const navLinks = [
  { label: 'Características', href: '#features' },
  { label: 'Precios', href: '#pricing' },
  { label: 'Testimonios', href: '#testimonials' },
  { label: 'Contacto', href: '#contact' },
];

export const heroContent = {
  badge: 'Potenciado con Inteligencia Artificial',
  title: 'Impulsa tu Productividad con Analítica y Automatización',
  subtitle: 'NovaSphere unifica tareas, proyectos y colaboración en una sola plataforma inteligente que aprende constantemente de tu flujo de trabajo, eliminando la fricción diaria y ayudándote a lograr resultados excepcionales en tiempo récord.',
  ctaPrimary: 'Comenzar Completamente Gratis',
  ctaSecondary: 'Solicitar una Demostración',
};

export const features = [
  {
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
    title: 'Automatización Inteligente',
    description: 'Nuestra Inteligencia Artificial se encarga de las tareas repetitivas y tediosas. Configura flujos de trabajo personalizados que se adaptan a tus necesidades y aprenden continuamente de tus patrones diarios para sugerir optimizaciones automáticas.',
  },
  {
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>',
    title: 'Analítica Avanzada',
    description: 'Accede a paneles de control en tiempo real con insights profundos y accionables. Visualiza el rendimiento de todo tu equipo de un vistazo, identifica cuellos de botella al instante y optimiza los procesos clave para maximizar la eficiencia general de la empresa.',
  },
  {
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    title: 'Colaboración en Tiempo Real',
    description: 'Crea espacios de trabajo totalmente compartidos con edición simultánea sin conflictos. Integra comentarios contextuales, menciones directas y un chat integrado para que la comunicación y la ejecución ocurran en el mismo lugar.',
  },
  {
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    title: 'Seguridad de Nivel Enterprise',
    description: 'Tu información está protegida con cifrado de extremo a extremo, tanto en tránsito como en reposo. Ofrecemos autenticación multifactor (MFA), roles basados en permisos (RBAC) y cumplimiento absoluto con normativas internacionales como GDPR y SOC2.',
  },
  {
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    title: 'Integraciones Poderosas',
    description: 'No rompas tu flujo de trabajo actual. NovaSphere se conecta de manera nativa con más de 200 herramientas líderes de la industria, incluyendo Slack, GitHub, Figma, Google Workspace, Jira y Salesforce, centralizando todo tu ecosistema en un solo tablero.',
  },
  {
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    title: 'Rendimiento Ultra-Rápido',
    description: 'Construido con una arquitectura moderna hiper-optimizada para garantizar velocidad extrema. Disfruta de cargas casi instantáneas, sincronización global de datos en milisegundos y una plataforma diseñada para funcionar con cero interrupciones.',
  },
];

export const pricingPlans = [
  {
    name: 'Starter',
    price: 'Gratis',
    period: '',
    description: 'Perfecto para comenzar y explorar la plataforma.',
    features: [
      'Hasta 5 proyectos',
      '1 GB de almacenamiento',
      'Automatizaciones básicas',
      'Soporte por email',
    ],
    cta: 'Comenzar Gratis',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/mes',
    description: 'Ideal para equipos que buscan escalar su productividad.',
    features: [
      'Proyectos ilimitados',
      '50 GB de almacenamiento',
      'IA avanzada incluida',
      'Analítica en tiempo real',
      'Integraciones premium',
      'Soporte prioritario 24/7',
    ],
    cta: 'Elegir Pro',
    highlighted: true,
    badge: 'Popular',
  },
  {
    name: 'Enterprise',
    price: '$49',
    period: '/mes',
    description: 'Para organizaciones que necesitan control total.',
    features: [
      'Todo de Pro incluido',
      'Almacenamiento ilimitado',
      'SSO y SCIM',
      'API personalizada',
      'SLA garantizado 99.9%',
      'Gerente de cuenta dedicado',
    ],
    cta: 'Contactar Ventas',
    highlighted: false,
  },
];

export const testimonials = [
  {
    quote: 'NovaSphere transformó la manera en que nuestro equipo trabaja. La automatización con IA nos ahorra más de 15 horas semanales.',
    name: 'Carolina Méndez',
    role: 'CTO',
    company: 'TechForward',
    initial: 'C',
    rating: 5,
  },
  {
    quote: 'La mejor plataforma de productividad que hemos probado. La colaboración en tiempo real es increíblemente fluida.',
    name: 'Alejandro Ríos',
    role: 'Product Manager',
    company: 'InnovaLab',
    initial: 'A',
    rating: 5,
  },
  {
    quote: 'La analítica avanzada nos dio visibilidad completa sobre nuestros procesos. Las decisiones ahora están basadas en datos reales.',
    name: 'María Fernández',
    role: 'VP de Operaciones',
    company: 'ScaleUp',
    initial: 'M',
    rating: 5,
  },
];

export const footerLinks = {
  product: {
    title: 'Producto',
    links: [
      { label: 'Características', href: '#features' },
      { label: 'Precios', href: '#pricing' },
      { label: 'Integraciones', href: '#' },
      { label: 'Changelog', href: '#' },
    ],
  },
  company: {
    title: 'Empresa',
    links: [
      { label: 'Acerca de', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Carreras', href: '#' },
      { label: 'Contacto', href: '#contact' },
    ],
  },
  resources: {
    title: 'Recursos',
    links: [
      { label: 'Documentación', href: '#' },
      { label: 'Soporte', href: '#' },
      { label: 'API', href: '#' },
      { label: 'Comunidad', href: '#' },
    ],
  },
};
