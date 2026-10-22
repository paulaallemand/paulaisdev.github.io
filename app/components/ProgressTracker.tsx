'use client'

import { useProgress } from '@/lib/hooks/useProgress'
import { useEffect } from 'react'
import { captureEvent } from '@/lib/analytics'

export function ProgressTracker({ trialId = 'ai_engineering' }: { trialId?: string }) {
  const { progress, milestones, loading } = useProgress(trialId)

  useEffect(() => {
    if (milestones) {
      if (milestones.completed_first_lesson) {
        captureEvent('milestone_unlocked', {
          milestone: 'first_lesson',
          trial: trialId,
        })
      }
      if (milestones.completed_module_a) {
        captureEvent('milestone_unlocked', {
          milestone: 'module_a',
          trial: trialId,
        })
      }
      if (milestones.completed_module_b) {
        captureEvent('milestone_unlocked', {
          milestone: 'module_b',
          trial: trialId,
        })
      }
      if (milestones.completed_all_lessons) {
        captureEvent('milestone_unlocked', {
          milestone: 'trial_completed',
          trial: trialId,
        })
      }
    }
  }, [milestones, trialId])

  if (loading || !progress) return null

  return (
    <div className="progress-tracker">
      <div className="progress-tracker__header">
        <h3>Seu Progresso</h3>
        <span className="progress-tracker__percent">{Math.round(progress.completion_percent)}%</span>
      </div>

      <div className="progress-tracker__bar">
        <div
          className="progress-tracker__fill"
          style={{ width: `${progress.completion_percent}%` }}
        />
      </div>

      <div className="progress-tracker__stats">
        <span>{progress.completed.length} de 4 lições completas</span>
        <span className="progress-tracker__updated">
          Atualizado {new Date(progress.last_updated).toLocaleDateString('pt-BR')}
        </span>
      </div>

      {milestones && (
        <div className="progress-tracker__milestones">
          {milestones.completed_first_lesson && (
            <span className="progress-tracker__badge">🎯 Primeiro passo</span>
          )}
          {milestones.completed_module_a && (
            <span className="progress-tracker__badge">📚 Módulo A</span>
          )}
          {milestones.completed_module_b && (
            <span className="progress-tracker__badge">🚀 Módulo B</span>
          )}
          {milestones.completed_all_lessons && (
            <span className="progress-tracker__badge">🏆 Trilha Concluída</span>
          )}
        </div>
      )}
    </div>
  )
}
