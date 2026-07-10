export interface NavLink {
  label: string
  href: string
}

export interface KpiItem {
  value: string
  label: string
}

export interface CompanyValue {
  id: string
  title: string
  icon: 'clock' | 'shield' | 'star'
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  rating: number
}

export interface ContactInfo {
  phones: string[]
  email: string
  address: string
}

export const siteContent = {
  brand: {
    name: 'TNT',
    tagline: 'Transporte y Logística',
    logoSrc: '/Logo-TNT-BlancoSimple.png',
    logoFooterSrc: '/Logo-TNT-BlancoSimple-footer.png',
    foundedYear: '2009',
  },

  navigation: [
    { label: 'NOSOTROS', href: '#nosotros' },
    { label: 'COBERTURA', href: '#cobertura' },
    { label: 'SERVICIOS', href: '#servicios' },
    { label: 'CONTACTO', href: '#contacto' },
  ] satisfies NavLink[],

  hero: {
    label: 'SERVICIOS DE CARGA NACIONAL',
    title: ['CARGA QUE', 'LLEGA PUNTUAL.', 'SIEMPRE.'],
    highlightWord: 'PUNTUAL.',
    description:
      'Conectamos tu mercancía con destinos en todo México. Rutas confiables, tiempos de entrega cumplidos y un equipo que conoce cada kilómetro del camino.',
    primaryCta: 'COTIZAR AHORA',
    secondaryCta: 'CONÓCENOS',
    image: '/src/assets/images/hero.jpg',
  },

  kpis: [
    { value: '+15', label: 'AÑOS DE EXPERIENCIA' },
    { value: '18', label: 'ESTADOS CON COBERTURA' },
    { value: '+500', label: 'CLIENTES SATISFECHOS' },
    { value: '+10K', label: 'VIAJES REALIZADOS' },
  ] satisfies KpiItem[],

  about: {
    id: 'nosotros',
    label: 'NUESTRA HISTORIA',
    title: ['UNA EMPRESA FAMILIAR', 'CON RAÍCES EN EL NORTE.'],
    highlightLine: 'CON RAÍCES EN EL NORTE.',
    paragraphs: [
      'TNT nació en 2009 en Hidalgo del Parral, Chihuahua, como un proyecto familiar con una visión clara: mover carga con puntualidad y trato humano en cada entrega.',
      'Lo que comenzó como una operación local en el norte de México creció paso a paso, ganándose la confianza de clientes que hoy nos eligen por nuestra constancia y cercanía.',
      'Hoy conectamos destinos en 18 estados de la República, manteniendo los mismos valores con los que empezamos: puntualidad, transparencia y calidad en cada viaje.',
    ],
    image: '/src/assets/images/about.jpg',
    sinceLabel: 'Desde',
  },

  values: [
    { id: 'puntualidad', title: 'PUNTUALIDAD', icon: 'clock' },
    { id: 'transparencia', title: 'TRANSPARENCIA', icon: 'shield' },
    { id: 'calidad', title: 'CALIDAD DE SERVICIO', icon: 'star' },
  ] satisfies CompanyValue[],

  coverage: {
    id: 'cobertura',
    label: 'COBERTURA NACIONAL',
    title: ['CONECTAMOS MÉXICO', 'DE NORTE A SUR.'],
    highlightLine: 'DE NORTE A SUR.',
    description:
      'Nuestra red logística abarca las principales rutas del país. Desde el norte hasta el centro y occidente, llevamos tu carga donde la necesites.',
    states: [
      'Chihuahua',
      'Sonora',
      'Sinaloa',
      'Durango',
      'Coahuila',
      'Nuevo León',
      'Tamaulipas',
      'Zacatecas',
      'Aguascalientes',
      'Jalisco',
      'Nayarit',
      'Colima',
      'Michoacán',
      'Guanajuato',
      'Querétaro',
      'San Luis Potosí',
      'Ciudad de México',
      'Estado de México',
    ],
    expansionNote: 'Más regiones próximamente.',
    mapPlaceholderText:
      'Mapa interactivo para visualizar puntos de entrega comunes.',
  },

  cta: {
    title: '¿LISTO PARA MOVER TU CARGA?',
    description:
      'Solicita una cotización sin compromiso. Nuestro equipo te responderá a la brevedad.',
    buttonLabel: 'SOLICITAR COTIZACIÓN',
  },

  testimonials: {
    id: 'testimonios',
    label: 'TESTIMONIOS',
    title: ['LO QUE DICEN', 'NUESTROS CLIENTES'],
    highlightLine: 'NUESTROS CLIENTES',
    items: [
      {
        id: '1',
        quote:
          'Llevamos más de tres años trabajando con TNT y la puntualidad en sus entregas es constante. Sabemos que nuestra mercancía llega en tiempo y forma.',
        author: 'Carlos Mendoza',
        role: 'Director de Operaciones, Distribuidora del Norte',
        rating: 5,
      },
      {
        id: '2',
        quote:
          'Lo que más valoramos es la comunicación directa. Siempre sabemos en qué punto está nuestro envío y el trato es muy profesional.',
        author: 'María Elena Ríos',
        role: 'Gerente de Logística, AgroExport MX',
        rating: 5,
      },
      {
        id: '3',
        quote:
          'TNT entiende las necesidades de una empresa familiar como la nuestra. Su servicio es confiable, transparente y siempre cumplen con lo que prometen.',
        author: 'Roberto Sánchez',
        role: 'Propietario, Comercializadora La Sierra',
        rating: 5,
      },
    ] satisfies Testimonial[],
  },

  footer: {
    id: 'contacto',
    description:
      'Empresa de transporte y logística con sede en Hidalgo del Parral, Chihuahua. Conectamos México con puntualidad y confianza.',
    contact: {
      phones: ['+52 (627) 123 4567', '+52 (627) 987 6543'],
      email: 'contacto@tntlogistica.mx',
      address: 'Hidalgo del Parral, Chihuahua, México',
    } satisfies ContactInfo,
    contactCta: {
      title: 'CONTÁCTANOS',
      description:
        '¿Tienes dudas o necesitas una cotización? Nuestro equipo está listo para atenderte.',
      buttonLabel: 'HABLAR CON NOSOTROS',
    },
    copyright: `© ${new Date().getFullYear()} TNT Transporte y Logística. Todos los derechos reservados.`,
    legalLinks: [
      { label: 'Aviso de Privacidad', href: '#' },
      { label: 'Términos y Condiciones', href: '#' },
    ],
  },
} as const

export type SiteContent = typeof siteContent
