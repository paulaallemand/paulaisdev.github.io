'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { getLessonBySlug, aiEngineeringLessons } from '@/lib/lessons'
import { captureEvent } from '@/lib/analytics'

export default function LessonPage() {
  const params = useParams()
  const router = useRouter()
  const locale = params.locale as string
  const slug = params.slug as string
  const [isCompleted, setIsCompleted] = useState(false)
  const [progress, setProgress] = useState(0)

  const lesson = getLessonBySlug(slug)
  const lessonIndex = aiEngineeringLessons.findIndex((l) => l.slug === slug)
  const totalLessons = aiEngineeringLessons.length
  const nextLesson = lessonIndex < totalLessons - 1 ? aiEngineeringLessons[lessonIndex + 1] : null

  useEffect(() => {
    if (!lesson) return

    const savedProgress = localStorage.getItem('user_progress_ai_engineering')
    let progressData = savedProgress ? JSON.parse(savedProgress) : { completed: [], current_lesson: slug }

    progressData.current_lesson = slug
    if (!progressData.completed.includes(slug)) {
      progressData.completed.push(slug)
    }

    progressData.completion_percent = (progressData.completed.length / totalLessons) * 100
    localStorage.setItem('user_progress_ai_engineering', JSON.stringify(progressData))
    setProgress(progressData.completion_percent)
    setIsCompleted(true)

    captureEvent('lesson_viewed', { trial: 'ai-engineering', lesson: slug })
  }, [lesson, slug, totalLessons])

  if (!lesson) return <div>Lição não encontrada</div>

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      <h1>{lesson.title}</h1>
      <p>{lesson.description}</p>

      <div style={{ marginBottom: '2rem' }}>
        <div>Progresso: {Math.round(progress)}%</div>
        <div style={{ width: '100%', height: '8px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
          <div style={{ width: progress + '%', height: '100%', backgroundColor: '#6f1d1b' }} />
        </div>
      </div>

      {isCompleted && <div>✅ Lição completa!</div>}

      <div style={{ marginTop: '2rem' }}>
        {nextLesson ? (
          <button onClick={() => router.push(`/${locale}/training/trilhas/ia/${nextLesson.slug}`)}>
            Próxima →
          </button>
        ) : (
          <button onClick={() => router.push(`/${locale}/training/trilhas`)}>
            Concluir trilha 🎉
          </button>
        )}
      </div>
    </main>
  )
}
