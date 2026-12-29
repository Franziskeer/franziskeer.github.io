const es = {
  meta: {
    title: 'Fran Piñero - Ingeniero de software',
  },
  hero: {
    greeting: 'Hola, soy',
    name: 'Fran Piñero',
    role: 'Ingeniero de software',
    lede:
      'Construyo las herramientas que me gustaría que ya existieran. A menudo con IA y siempre pensadas para sentirse bien al usarlas.',
  },
  contact: {
    title: 'Contacto',
    location: 'Alicante, España',
    emailCta: 'Escríbeme',
    portraitAlt: 'Fran Piñero',
  },
  experiences: {
    title: 'Experiencia y proyectos',
    labels: {
      experience: 'Experiencia',
      project: 'Proyecto',
    },
    necomplus: {
      kind: 'experience',
      period: '2023 - Actualidad',
      role: 'Desarrollador de Transformación Digital',
      company: 'Grupo Necomplus (Member of ASEE GROUP)',
      highlights: [
        'Diseño e implementación de soluciones basadas en IA generativa para automatización y asistencia conversacional.',
        'Diseño de herramientas internas para optimizar procesos operativos.',
        'Despliegue de soluciones cloud en Azure con Docker y CI/CD.',
        'Análisis de necesidades operativas y definición de soluciones técnicas.',
        'Diseño e implementación de aplicaciones frontend para entornos corporativos.',
        'Integración de servicios, APIs y plataformas corporativas.',
        'Metodologías de ayuda al desarrollador con IA agéntica orientadas a Spec Driven Development.',
      ],
    },
    posiziona: {
      kind: 'experience',
      period: '2019 - 2023',
      role: 'Desarrollador web de aplicaciones de gestión',
      company: 'Posiziona Tecnologías de la Información',
      highlights: [
        'Desarrollo de aplicaciones de gestión con Laravel y Vue.js.',
        'Desarrollo y mantenimiento de proyectos e-commerce con PrestaShop y WordPress.',
        'Diseño de interfaces de paneles de administración, manejo de bases de datos y gestión de entornos Docker.',
      ],
    },
    coffizine: {
      kind: 'project',
      period: '2023',
      role: 'Coffizine',
      company: 'Universidad de Alicante - Trabajo Final de Grado',
      highlights: [
        'Aplicación web de generación interactiva de formularios.',
        'Proyecto académico de Ingeniería del Software.',
      ],
    },
  },
  scroll: {
    hint: 'Desliza',
  },
  language: {
    en: 'EN',
    es: 'ES',
    label: 'Idioma',
    switchTo: 'Cambiar a {{language}}',
  },
} as const

export default es
