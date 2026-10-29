import { aiEngineeringLessons } from '@/lib/lessons'

export function generateStaticParams() {
  const locales = ['pt-BR']
  return locales.flatMap((locale) =>
    aiEngineeringLessons.map((lesson) => ({
      locale,
      slug: lesson.slug,
    }))
  )
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
