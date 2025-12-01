import { useState, useEffect } from 'react'
import axios from 'axios'

/**
 * Main App Component
 * 
 * This component:
 * - Fetches a "hello" message from the backend
 * - Displays it on the page
 * - Shows loading and error states
 */
function App() {
  const [message, setMessage] = useState<string>('Loading...')
  const [status, setStatus] = useState<string>('')

  // useEffect runs when the component first loads
  useEffect(() => {
    // Fetch data from backend
    axios.get('/api/v1/hello')
      .then(response => {
        setMessage(response.data.message)
        setStatus(response.data.status)
      })
      .catch(error => {
        setMessage('Error connecting to backend')
        console.error('Error:', error)
      })
  }, [])

  return (
    <div style={{ 
      padding: '2rem', 
      textAlign: 'center',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <h1>🚀 SmartSplit</h1>
      <p>AI-Powered Expense Splitting Platform</p>
      <div style={{ 
        marginTop: '2rem',
        padding: '1rem',
        backgroundColor: '#f0f0f0',
        borderRadius: '8px',
        display: 'inline-block'
      }}>
        <p><strong>Backend Status:</strong> {status}</p>
        <p><strong>Message:</strong> {message}</p>
      </div>
      <p style={{ marginTop: '2rem', color: '#666' }}>
        Frontend is running on <code>localhost:5173</code><br />
        Backend is running on <code>localhost:8080</code>
      </p>
    </div>
  )
}

export default App
