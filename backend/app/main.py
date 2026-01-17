from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import Message, AnalysisResponse
from sentiment import analyze_sentiment
from database import save_message, get_recent_messages
import uuid
from datetime import datetime

app = FastAPI(title="Smart Inbox API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/analyze", response_model=AnalysisResponse)
async def analyze_message(message: Message):
    try:
        result = analyze_sentiment(message.text)
        
        message_data = {
            "message_id": str(uuid.uuid4()),
            "text": message.text,
            "sender": message.sender,
            "category": message.category,
            "sentiment": result["sentiment"],
            "confidence": result["confidence"],
            "timestamp": datetime.utcnow().isoformat(),
            "priority": "HIGH" if result["sentiment"] == "negative" else "NORMAL"
        }
        
        save_message(message_data)
        return AnalysisResponse(**message_data)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/messages")
async def get_messages(limit: int = 20):
    return get_recent_messages(limit)

@app.get("/api/stats")
async def get_stats():
    messages = get_recent_messages(100)
    total = len(messages)
    positive = sum(1 for m in messages if m.get("sentiment") == "positive")
    negative = sum(1 for m in messages if m.get("sentiment") == "negative")
    neutral = total - positive - negative
    
    return {
        "total": total,
        "positive": positive,
        "negative": negative,
        "neutral": neutral
    }

@app.get("/health")
async def health():
    return {"status": "healthy", "service": "smart-inbox"}
