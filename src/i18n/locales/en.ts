const en = {
  meta: {
    title: 'Fran Piñero - Software Engineer',
  },
  hero: {
    greeting: "Hi, I'm",
    name: 'Fran Piñero',
    role: 'Software Engineer',
    lede:
      'I build the tools I wish already existed. Often powered by AI and always designed to feel good to use.',
  },
  contact: {
    title: 'Contact',
    location: 'Alicante, Spain',
    emailCta: 'Email me',
    portraitAlt: 'Fran Piñero',
  },
  experiences: {
    title: 'Experience & projects',
    labels: {
      experience: 'Experience',
      project: 'Project',
    },
    necomplus: {
      kind: 'experience',
      period: '2023 - Present',
      role: 'Digital Transformation Developer',
      company: 'Grupo Necomplus (Member of ASEE GROUP)',
      highlights: [
        'Designed and implemented generative AI solutions for automation and conversational assistance.',
        'Built internal tools to streamline operational workflows.',
        'Deployed cloud solutions on Azure with Docker and CI/CD.',
        'Analyzed operational needs and defined technical solutions.',
        'Designed and shipped frontend applications for corporate environments.',
        'Integrated services, APIs, and enterprise platforms.',
        'Applied agentic AI development practices oriented to Spec Driven Development.',
      ],
    },
    posiziona: {
      kind: 'experience',
      period: '2019 - 2023',
      role: 'Management Web Application Developer',
      company: 'Posiziona Tecnologías de la Información',
      highlights: [
        'Developed management applications with Laravel and Vue.js.',
        'Built and maintained e-commerce projects with PrestaShop and WordPress.',
        'Designed admin panel interfaces, managed databases, and handled Docker environments.',
      ],
    },
    coffizine: {
      kind: 'project',
      period: '2023',
      role: 'Coffizine',
      company: 'University of Alicante - Final Degree Project',
      highlights: [
        'Interactive web form generation application.',
        'Academic project in Software Engineering.',
      ],
    },
  },
  scroll: {
    hint: 'Scroll',
  },
  language: {
    en: 'EN',
    es: 'ES',
    label: 'Language',
    switchTo: 'Switch to {{language}}',
  },
} as const

export default en
