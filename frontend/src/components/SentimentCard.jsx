export default function SentimentCard({ message }) {
  return (
    <div className={`message-card ${message.sentiment}`}>
      <div className="message-header">
        <div>
          <span className="message-sender">{message.sender}</span>
          <span className="message-category">• {message.category}</span>
        </div>
        {message.priority === 'HIGH' && (
          <span className="priority-badge">URGENT</span>
        )}
      </div>
      <p className="message-text">{message.text}</p>
      <div className="message-footer">
        <span className="sentiment-label">{message.sentiment}</span>
        <span>{(message.confidence * 100).toFixed(0)}% confident</span>
      </div>
    </div>
  )
}
