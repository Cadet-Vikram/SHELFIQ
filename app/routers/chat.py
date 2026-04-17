"""AI Shopping Assistant chat API routes."""

from fastapi import APIRouter
from app.models.schemas import ChatRequest
from app.services import gemini_service, data_service

router = APIRouter(prefix="/api/chat", tags=["Chat Assistant"])


@router.post("/")
async def chat(request: ChatRequest):
    """Send a message to the AI shopping assistant."""
    products = data_service.get_products()

    # Build customer context if provided
    customer_context = request.customer_context
    if not customer_context:
        customer_context = {
            "store_name": "ShelfIQ Premium Grocery",
            "current_promotions": [
                "20% off all organic produce this week",
                "Buy 2 get 1 free on snacks",
                "Free delivery on orders over $50",
            ],
            "store_hours": "7am - 10pm, 7 days a week",
        }

    history = [{"role": m.role, "content": m.content} for m in request.conversation_history]

    result = await gemini_service.chat_with_assistant(
        message=request.message,
        conversation_history=history,
        products=products,
        customer_context=customer_context,
    )

    return result


@router.get("/suggestions")
async def get_chat_suggestions():
    """Get suggested conversation starters for the chatbot."""
    return {
        "suggestions": [
            "What are your best-selling products this week?",
            "I'm looking for healthy snacks under $5",
            "What pairs well with salmon for dinner?",
            "Do you have any gluten-free options?",
            "What's on promotion right now?",
            "I need ingredients for a Mediterranean salad",
        ]
    }
