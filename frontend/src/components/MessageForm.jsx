import { useState } from 'react'

export default function MessageForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    text: '',
    sender: '',
    category: 'general'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({ text: '', sender: '', category: 'general' })
  }

  return (
    <div className="form-card">
      <h2>Submit Message</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Message</label>
          <textarea
            value={formData.text}
            onChange={(e) => setFormData({...formData, text: e.target.value})}
            placeholder="Enter your message..."
            required
          />
        </div>
        <div className="form-group">
          <label>Sender</label>
          <input
            type="text"
            value={formData.sender}
            onChange={(e) => setFormData({...formData, sender: e.target.value})}
            placeholder="your@email.com"
            required
          />
        </div>
        <div className="form-group">
          <label>Category</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
          >
            <option value="general">General</option>
            <option value="support">Support</option>
            <option value="feedback">Feedback</option>
            <option value="complaint">Complaint</option>
          </select>
        </div>
        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Analyzing...' : 'Analyze Message'}
        </button>
      </form>
    </div>
  )
}
