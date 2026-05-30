export const navLinks = [
  { label: 'Soluciones', href: '#features' },
  { label: 'Planes', href: '#pricing' },
  { label: 'Opiniones', href: '#testimonials' },
  { label: 'Contacto', href: '#contact' },
];

export const heroContent = {
  badge: 'Plataforma Financiera Inteligente',
  title: 'Toma el Control Total de tus Finanzas Personales',
  subtitle: 'Zenith centraliza tus cuentas, inversiones y presupuestos en un solo lugar. Analiza tus gastos con inteligencia artificial, automatiza tus ahorros y construye el patrimonio que mereces con herramientas profesionales al alcance de todos.',
  ctaPrimary: 'Crear Cuenta Gratis',
  ctaSecondary: 'Ver Soluciones',
};

export const features = [
  {
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
    title: 'Analisis de Gastos',
    description: 'Visualiza tus patrones de consumo con graficos interactivos en tiempo real. Nuestro motor de inteligencia artificial categoriza automaticamente cada transaccion y te alerta cuando detecta gastos inusuales o suscripciones olvidadas.',
  },
  {
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
    title: 'Gestion Multi-Cuenta',
    description: 'Conecta todas tus cuentas bancarias, tarjetas de credito e inversiones en un unico dashboard centralizado. Sincronizacion automatica con mas de 120 instituciones financieras en Latinoamerica y Europa sin compartir tus credenciales.',
  },
  {
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
    title: 'Ahorro Automatizado',
    description: 'Configura reglas inteligentes que redondean tus compras o transfieren montos fijos a tus metas de ahorro. El sistema aprende de tus ingresos y gastos para sugerir el monto optimo sin afectar tu liquidez mensual.',
  },
  {
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>',
    title: 'Portafolio de Inversiones',
    description: 'Accede a fondos indexados, ETFs y renta fija desde tu aplicacion. Recibe recomendaciones personalizadas basadas en tu perfil de riesgo, horizonte temporal y objetivos financieros con reportes de rendimiento detallados.',
  },
  {
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    title: 'Seguridad Bancaria',
    description: 'Proteccion de nivel bancario con cifrado AES-256, autenticacion biometrica y monitoreo continuo de actividad sospechosa. Cumplimiento total con regulaciones PCI DSS, GDPR y normativas financieras locales.',
  },
  {
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    title: 'Finanzas Familiares',
    description: 'Comparte presupuestos con tu pareja o familia sin perder la privacidad individual. Establece metas compartidas, asigna responsabilidades de gasto y visualiza el progreso colectivo hacia objetivos como vacaciones o la compra de vivienda.',
  },
];

export const pricingPlans = [
  {
    name: 'Personal',
    price: 'Gratis',
    period: '',
    description: 'Para comenzar a organizar tus finanzas personales.',
    features: [
      'Hasta 3 cuentas conectadas',
      'Categorizacion automatica',
      'Presupuesto mensual basico',
      'Alertas de gastos inusuales',
    ],
    cta: 'Comenzar Gratis',
    highlighted: false,
  },
  {
    name: 'Premium',
    price: '$15',
    period: '/mes',
    description: 'Herramientas avanzadas para maximizar tu patrimonio.',
    features: [
      'Cuentas ilimitadas',
      'Portafolio de inversiones',
      'Ahorro automatizado con IA',
      'Reportes fiscales anuales',
      'Metas financieras avanzadas',
      'Soporte prioritario 24/7',
    ],
    cta: 'Activar Premium',
    highlighted: true,
    badge: 'Recomendado',
  },
  {
    name: 'Familiar',
    price: '$25',
    period: '/mes',
    description: 'Gestion integral para toda tu familia.',
    features: [
      'Todo de Premium incluido',
      'Hasta 5 miembros familiares',
      'Presupuestos compartidos',
      'Asesor financiero trimestral',
      'Seguro de proteccion digital',
      'Acceso anticipado a funciones',
    ],
    cta: 'Plan Familiar',
    highlighted: false,
  },
];

export const testimonials = [
  {
    quote: 'Zenith me ayudo a descubrir que gastaba mas de $200 mensuales en suscripciones que ni usaba. En tres meses logre ahorrar lo suficiente para mi fondo de emergencia.',
    name: 'Daniela Herrera',
    role: 'Directora de Marketing',
    company: 'MediaLab',
    initial: 'D',
    rating: 5,
  },
  {
    quote: 'El portafolio de inversiones es increiblemente intuitivo. Nunca habia invertido antes y Zenith me guio paso a paso hasta construir una cartera diversificada y rentable.',
    name: 'Marco Gutierrez',
    role: 'Ingeniero de Software',
    company: 'TechCorp',
    initial: 'M',
    rating: 5,
  },
  {
    quote: 'Gestionar las finanzas familiares era un caos hasta que encontramos Zenith. Ahora mi esposa y yo tenemos visibilidad total y estamos ahorrando para nuestra primera casa.',
    name: 'Isabella Moreno',
    role: 'Contadora Publica',
    company: 'FinGroup',
    initial: 'I',
    rating: 5,
  },
];

export const footerLinks = {
  product: {
    title: 'Producto',
    links: [
      { label: 'Soluciones', href: '#features' },
      { label: 'Planes', href: '#pricing' },
      { label: 'Inversiones', href: '#' },
      { label: 'Seguridad', href: '#' },
    ],
  },
  company: {
    title: 'Empresa',
    links: [
      { label: 'Nosotros', href: '#' },
      { label: 'Carreras', href: '#' },
      { label: 'Prensa', href: '#' },
      { label: 'Contacto', href: '#contact' },
    ],
  },
  resources: {
    title: 'Recursos',
    links: [
      { label: 'Centro de Ayuda', href: '#' },
      { label: 'Blog Financiero', href: '#' },
      { label: 'API para Empresas', href: '#' },
      { label: 'Comunidad', href: '#' },
    ],
  },
};
