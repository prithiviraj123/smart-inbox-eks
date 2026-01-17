from pydantic import BaseModel, Field

class Message(BaseModel):
    text: str = Field(..., min_length=1, max_length=5000)
    sender: str = Field(..., min_length=1)
    category: str = Field(default="general")

class AnalysisResponse(BaseModel):
    message_id: str
    text: str
    sender: str
    category: str
    sentiment: str
    confidence: float
    timestamp: str
    priority: str
