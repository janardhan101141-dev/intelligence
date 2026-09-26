import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

export default function Dashboard() {
  const { user, signOut, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading && !user) {
      navigate('/signin')
    }
  }, [loading, user, navigate])

  if (loading) {
    return (
      <div style={styles.loading}>
        <p>Loading…</p>
      </div>
    )
  }

  if (!user) return null

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <h1 style={styles.logo}>Asset Manager</h1>
          <button onClick={() => signOut()} style={styles.signOutButton}>
            Sign out
          </button>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.welcomeCard}>
          <h2 style={styles.welcomeTitle}>You're signed in</h2>
          <p style={styles.welcomeText}>
            Welcome, <strong>{user.email}</strong>. Your account is set up and ready to go.
          </p>
        </div>
      </main>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: '#f8fafc',
    fontFamily: 'Inter, sans-serif',
  },
  loading: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Inter, sans-serif',
    color: '#64748b',
  },
  header: {
    background: '#fff',
    borderBottom: '1px solid #e2e8f0',
  },
  headerInner: {
    maxWidth: '960px',
    margin: '0 auto',
    padding: '16px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontSize: '20px',
    fontWeight: 700,
    color: '#1a202c',
    margin: 0,
  },
  signOutButton: {
    padding: '8px 18px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    background: '#fff',
    color: '#334155',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background 0.2s, border-color 0.2s',
  },
  main: {
    maxWidth: '960px',
    margin: '0 auto',
    padding: '48px 24px',
  },
  welcomeCard: {
    background: '#fff',
    borderRadius: '16px',
    padding: '40px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  },
  welcomeTitle: {
    fontSize: '24px',
    fontWeight: 700,
    color: '#1a202c',
    margin: '0 0 8px',
  },
  welcomeText: {
    fontSize: '16px',
    color: '#64748b',
    margin: 0,
  },
}
