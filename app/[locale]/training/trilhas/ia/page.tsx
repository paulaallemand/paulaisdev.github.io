'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { getTrialMetadata, aiEngineeringLessons } from '@/lib/lessons'
import { captureEvent } from '@/lib/analytics'

export default function TrialPage() {
  const params = useParams()
  const router = useRouter()
  const locale = params.locale as string
  const [currentLessonSlug, setCurrentLessonSlug] = useState<string | null>(null)

  useEffect(() => {
    // Load progress from localStorage
    const progress = localStorage.getItem('user_progress_ai_engineering')
    if (progress) {
      try {
        const parsed = JSON.parse(progress)
        setCurrentLessonSlug(parsed.current_lesson)
      } catch (e) {
        setCurrentLessonSlug(null)
      }
    }

    captureEvent('trial_page_viewed', {
      trial: 'ai-engineering',
      locale,
    })
  }, [locale])

  const trial = getTrialMetadata('ai-engineering')
  if (!trial) return <div>Trilha não encontrada</div>

  const handleLessonClick = (lessonSlug: string) => {
    router.push(`/${locale}/training/trilhas/ia/${lessonSlug}`)
    captureEvent('lesson_started', {
      trial: 'ai-engineering',
      lesson: lessonSlug,
    })
  }

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      {/* Breadcrumb */}
      <nav style={{ marginBottom: '2rem', fontSize: '0.875rem', color: '#565a5b' }}>
        <a href={`/${locale}/training`}>Training</a> / <a href={`/${locale}/training/trilhas`}>Trilhas</a> /{' '}
        <span>{trial.title}</span>
      </nav>

      {/* Header */}
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>{trial.title}</h1>
        <p style={{ color: '#565a5b', fontSize: '1rem', lineHeight: '1.5' }}>{trial.description}</p>
      </div>

      {/* Progress Bar */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ fontSize: '0.875rem', marginBottom: '0.5rem', color: '#0c1618' }}>
          {currentLessonSlug ? `Continuando de: ${currentLessonSlug}` : 'Comece sua jornada'}
        </div>
        <div
          style={{
            width: '100%',
            height: '8px',
            backgroundColor: '#f0f0f0',
            borderRadius: '4px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${((aiEngineeringLessons.length - 1) / aiEngineeringLessons.length) * 100}%`,
              height: '100%',
              backgroundColor: '#6f1d1b',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      {/* Lessons List */}
      <div style={{ display: 'grid', gap: '1rem' }}>
        {trial.lessons.map((lesson) => (
          <div
            key={lesson.id}
            onClick={() => handleLessonClick(lesson.slug)}
            style={{
              padding: '1.5rem',
              border: '1px solid #e0e0e0',
              borderRadius: '4px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              backgroundColor: currentLessonSlug === lesson.slug ? '#f7fbfd' : '#fff',
              borderLeft: currentLessonSlug === lesson.slug ? '4px solid #6f1d1b' : 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: '#0c1618' }}>{lesson.title}</h3>
                <p style={{ margin: '0 0 1rem 0', color: '#565a5b', fontSize: '0.9rem' }}>
                  {lesson.description}
                </p>
                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: '#565a5b' }}>
                  <span>⏱️ {lesson.duration}</span>
                  <span>📊 {lesson.difficulty}</span>
                  <span>📦 {lesson.module}</span>
                </div>
              </div>
              <div
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#f0f0f0',
                  borderRadius: '4px',
                  fontSize: '0.875rem',
                  whiteSpace: 'nowrap',
                }}
              >
                {currentLessonSlug === lesson.slug ? '▶️ Continuar' : 'Começar →'}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Resources */}
      {trial.lessons.some((l) => l.resources && l.resources.length > 0) && (
        <div style={{ marginTop: '3rem', padding: '1.5rem', backgroundColor: '#f7fbfd', borderRadius: '4px' }}>
          <h3>Recursos adicionais</h3>
          <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem' }}>
            {trial.lessons.map((lesson) =>
              lesson.resources?.map((resource) => (
                <li key={`${lesson.id}-${resource.label}`}>
                  <a href={resource.url} target="_blank" rel="noopener noreferrer">
                    {resource.label} ({lesson.title})
                  </a>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </main>
  )
}
