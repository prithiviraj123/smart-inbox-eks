import { useState, useEffect } from 'react'
import MessageForm from './components/MessageForm'
import Dashboard from './components/Dashboard'
import { analyzeMessage, getMessages, getStats } from './api/client'
import './App.css'

function App() {
  const [messages, setMessages] = useState([])
  const [stats, setStats] = useState({ total: 0, positive: 0, negative: 0, neutral: 0 })
  const [loading, setLoading] = useState(false)

  const fetchData = async () => {
    try {
      const [msgs, sts] = await Promise.all([getMessages(), getStats()])
      setMessages(msgs)
      setStats(sts)
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleSubmit = async (messageData) => {
    setLoading(true)
    try {
      await analyzeMessage(messageData)
      await fetchData()
    } catch (error) {
      console.error('Error analyzing message:', error)
      alert('Error analyzing message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>📧 Smart Inbox</h1>
        <p>AI-Powered Message Routing System</p>
      </header>

      <main className="container">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Messages</h3>
            <p className="stat-number">{stats.total}</p>
          </div>
          <div className="stat-card positive">
            <h3>Positive</h3>
            <p className="stat-number">{stats.positive}</p>
          </div>
          <div className="stat-card negative">
            <h3>Negative</h3>
            <p className="stat-number">{stats.negative}</p>
          </div>
          <div className="stat-card neutral">
            <h3>Neutral</h3>
            <p className="stat-number">{stats.neutral}</p>
          </div>
        </div>

        <div className="content-grid">
          <MessageForm onSubmit={handleSubmit} loading={loading} />
          <Dashboard messages={messages} />
        </div>
      </main>
    </div>
  )
}

export default App
