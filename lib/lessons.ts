export interface LessonMetadata {
  id: string
  title: string
  description: string
  duration: string
  difficulty: 'iniciante' | 'intermediário' | 'avançado'
  module: string
  order: number
  resources?: {
    label: string
    url: string
  }[]
}

export interface Lesson extends LessonMetadata {
  slug: string
  content: string
}

export interface TrialkaMetadata {
  id: string
  title: string
  description: string
  lessons: LessonMetadata[]
}

// Mock lessons data - will be replaced with real MDX frontmatter parsing
export const aiEngineeringLessons: Lesson[] = [
  {
    id: 'ai-001',
    slug: '01-intro',
    title: 'Introdução: IA por dentro',
    description: 'O que é IA, como funciona, e por que importa',
    duration: '15 min',
    difficulty: 'iniciante',
    module: 'Fundamentos',
    order: 1,
    content: '',
    resources: [
      {
        label: 'Artigo: História da IA',
        url: 'https://...',
      },
    ],
  },
  {
    id: 'ai-002',
    slug: '02-modulo-a',
    title: 'Módulo A: Machine Learning Básico',
    description: 'Entendendo algoritmos de ML sem código',
    duration: '25 min',
    difficulty: 'iniciante',
    module: 'Módulo A',
    order: 2,
    content: '',
    resources: [],
  },
  {
    id: 'ai-003',
    slug: '03-modulo-b',
    title: 'Módulo B: Deep Learning e Neural Networks',
    description: 'Como redes neurais transformam dados em insights',
    duration: '30 min',
    difficulty: 'intermediário',
    module: 'Módulo B',
    order: 3,
    content: '',
    resources: [],
  },
  {
    id: 'ai-004',
    slug: '04-exercicios',
    title: 'Exercícios Práticos',
    description: 'Aplique o que aprendeu com exemplos reais',
    duration: '40 min',
    difficulty: 'intermediário',
    module: 'Prática',
    order: 4,
    content: '',
    resources: [
      {
        label: 'Google Colab Notebook',
        url: 'https://colab.research.google.com',
      },
    ],
  },
]

export function getLessonBySlug(slug: string): Lesson | undefined {
  return aiEngineeringLessons.find((lesson) => lesson.slug === slug)
}

export function getTrialMetadata(trialId: string) {
  if (trialId === 'ai-engineering') {
    return {
      id: 'ai-engineering',
      title: 'IA por dentro, sem código',
      description: 'Entenda como IA funciona na prática, sem ser necessário saber programar',
      lessons: aiEngineeringLessons,
    }
  }
  return null
}
