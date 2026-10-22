// Dev mode bypass para testing
const DEV_MODE = process.env.NODE_ENV === 'development'
const BYPASS_AUTH = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('dev_bypass')

export interface AuthUser {
  email: string
  name: string
  picture?: string
}

export function isDevMode(): boolean {
  return DEV_MODE && BYPASS_AUTH
}

export function getDevUser(): AuthUser {
  return {
    email: 'dev@example.com',
    name: 'Dev User',
    picture: '👨‍💻',
  }
}

export function getAuthUser(): AuthUser | null {
  if (typeof window === 'undefined') return null

  // Check if dev mode bypass is active
  if (isDevMode()) {
    return getDevUser()
  }

  // Check localStorage for real auth
  const token = localStorage.getItem('google_auth_token')
  const email = localStorage.getItem('google_user_email')
  const name = localStorage.getItem('google_user_name')

  if (token && email) {
    return {
      email,
      name: name || 'User',
    }
  }

  return null
}

export function logoutUser(): void {
  if (typeof window === 'undefined') return

  localStorage.removeItem('google_auth_token')
  localStorage.removeItem('google_user_email')
  localStorage.removeItem('google_user_name')
  localStorage.removeItem('google_login_timestamp')

  window.location.href = '/'
}
