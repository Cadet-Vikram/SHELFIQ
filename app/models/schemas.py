"""Pydantic models for ShelfIQ API."""
from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class Product(BaseModel):
    id: str
    name: str
    category: str
    price: float
    stock: int
    reorder_level: int
    image_url: str
    description: str
    rating: float
    reviews_count: int
    supplier: str
    sku: str


class SalesRecord(BaseModel):
    date: str
    product_id: str
    quantity: int
    revenue: float


class CustomerReview(BaseModel):
    id: str
    product_id: str
    customer_name: str
    rating: int
    comment: str
    date: str
    sentiment: Optional[str] = None
    sentiment_score: Optional[float] = None


class RecommendationRequest(BaseModel):
    customer_id: str
    purchase_history: list[str] = []
    preferences: list[str] = []
    budget_range: Optional[str] = None


class RecommendationResponse(BaseModel):
    recommendations: list[dict]
    reasoning: str


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str
    conversation_history: list[ChatMessage] = []
    customer_context: Optional[dict] = None


class ChatResponse(BaseModel):
    reply: str
    suggested_products: list[dict] = []
    action: Optional[str] = None


class ForecastRequest(BaseModel):
    product_id: Optional[str] = None
    category: Optional[str] = None
    days_ahead: int = 30


class ForecastResponse(BaseModel):
    forecast: list[dict]
    insights: str
    confidence: float


class SentimentRequest(BaseModel):
    reviews: list[str]


class SentimentResponse(BaseModel):
    results: list[dict]
    overall_sentiment: str
    summary: str


class InventoryAlert(BaseModel):
    product_id: str
    product_name: str
    current_stock: int
    reorder_level: int
    alert_type: str
    severity: str
    recommendation: str
