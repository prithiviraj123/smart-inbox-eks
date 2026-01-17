import SentimentCard from './SentimentCard'

export default function Dashboard({ messages }) {
  return (
    <div className="dashboard-card">
      <h2>Recent Messages</h2>
      <div className="messages-list">
        {messages.length === 0 ? (
          <div className="empty-state">
            <p>No messages yet. Submit your first message!</p>
          </div>
        ) : (
          messages.map((msg) => <SentimentCard key={msg.message_id} message={msg} />)
        )}
      </div>
    </div>
  )
}
