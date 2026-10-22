import { useEffect, useState } from 'react'

export interface ProgressData {
  current_lesson: string | null
  completed: string[]
  completion_percent: number
  last_updated: string
}

export interface MilestoneData {
  completed_first_lesson: boolean
  completed_module_a: boolean
  completed_module_b: boolean
  completed_all_lessons: boolean
}

export function useProgress(trialId: string = 'ai_engineering') {
  const [progress, setProgress] = useState<ProgressData | null>(null)
  const [milestones, setMilestones] = useState<MilestoneData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load from localStorage
    const savedProgress = localStorage.getItem(`user_progress_${trialId}`)
    const savedMilestones = localStorage.getItem(`user_milestones_${trialId}`)

    if (savedProgress) {
      setProgress(JSON.parse(savedProgress))
    }

    if (savedMilestones) {
      setMilestones(JSON.parse(savedMilestones))
    }

    setLoading(false)
  }, [trialId])

  const updateProgress = (newProgress: Partial<ProgressData>) => {
    const updated = {
      ...progress,
      ...newProgress,
      last_updated: new Date().toISOString(),
    } as ProgressData

    setProgress(updated)
    localStorage.setItem(`user_progress_${trialId}`, JSON.stringify(updated))
    checkMilestones(updated)
  }

  const checkMilestones = (progressData: ProgressData) => {
    const newMilestones: MilestoneData = {
      completed_first_lesson: progressData.completed.length > 0,
      completed_module_a: progressData.completed.includes('02-modulo-a'),
      completed_module_b: progressData.completed.includes('03-modulo-b'),
      completed_all_lessons: progressData.completion_percent === 100,
    }

    setMilestones(newMilestones)
    localStorage.setItem(`user_milestones_${trialId}`, JSON.stringify(newMilestones))
  }

  return {
    progress,
    milestones,
    loading,
    updateProgress,
  }
}
