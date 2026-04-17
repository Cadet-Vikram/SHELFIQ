"""Product recommendation API routes."""

from fastapi import APIRouter
from app.services import gemini_service, data_service

router = APIRouter(prefix="/api/recommendations", tags=["Recommendations"])


@router.get("/")
async def get_recommendations(customer_id: str = "CUST001"):
    """Get AI-powered product recommendations for a customer."""
    customer = data_service.get_customer(customer_id)
    if not customer:
        customer = data_service.get_customers()[0]

    products = data_service.get_products()
    # Exclude products already in purchase history for cross-sell focus
    available = [p for p in products if p["id"] not in customer.get("purchase_history", [])]

    result = await gemini_service.get_recommendations(customer, available)
    return {"customer": customer, **result}


@router.get("/customers")
async def list_customers():
    """List all customer profiles for recommendation targeting."""
    return {"customers": data_service.get_customers()}
