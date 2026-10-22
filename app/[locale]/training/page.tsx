'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { getAuthUser, logoutUser } from '@/lib/auth'
import { captureEvent } from '@/lib/analytics'

export default function TrainingPage() {
  const params = useParams()
  const locale = params.locale as string
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const authUser = getAuthUser()
    if (authUser) {
      setUser(authUser)
      captureEvent('training_page_accessed', { email: authUser.email, authenticated: true })
    } else {
      captureEvent('training_page_accessed', { authenticated: false })
    }
    setLoading(false)
  }, [])

  if (loading) return <div>Carregando...</div>

  if (!user) {
    return (
      <main style={{ maxWidth: '600px', margin: '4rem auto', padding: '2rem', textAlign: 'center' }}>
        <h1>Acesso Restrito</h1>
        <p>Você precisa estar logado para acessar a plataforma de training.</p>
        <a href={`/${locale}/training/login`}>Fazer login →</a>

        <div style={{ marginTop: '3rem', padding: '1rem', backgroundColor: '#f7fbfd', borderRadius: '4px' }}>
          <p style={{ fontSize: '0.875rem' }}>
            <strong>Dev mode:</strong> Adicione <code>?dev_bypass</code> à URL pra acessar sem fazer login.
          </p>
        </div>
      </main>
    )
  }

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1>Bem-vindo à Plataforma de Training</h1>
          <p>Logado como: {user.email}</p>
        </div>
        <button onClick={() => logoutUser()} style={{ padding: '0.5rem 1rem' }}>
          Logout
        </button>
      </div>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        <a href={`/${locale}/training/trilhas/ia`} style={{ padding: '1.5rem', border: '2px solid #6f1d1b', borderRadius: '8px', textDecoration: 'none' }}>
          <h3 style={{ marginTop: 0 }}>IA por dentro, sem código</h3>
          <p>Entenda como IA funciona na prática, sem ser necessário saber programar</p>
        </a>

        <a href={`/${locale}/training/glossario`} style={{ padding: '1.5rem', border: '2px solid #565a5b', borderRadius: '8px', textDecoration: 'none' }}>
          <h3 style={{ marginTop: 0 }}>Glossário</h3>
          <p>Termos e conceitos explicados de forma acessível</p>
        </a>
      </div>
    </main>
  )
}
