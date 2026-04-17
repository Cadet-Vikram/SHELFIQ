"""Groq AI service for ShelfIQ.

Handles all AI-powered features using Groq's high-speed ASYNC inference.
Corrects the 'proxies' TypeError by using the updated SDK and Async client.
"""

import os
import json
import logging
from groq import AsyncGroq
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

# Initialize Groq client
_client = None


def _get_client():
    """Lazy-initialize the AsyncGroq client."""
    global _client
    if _client is None:
        api_key = os.environ.get("GROQ_API_KEY", "")
        if not api_key:
            logger.warning("GROQ_API_KEY not set. AI features will return mock responses.")
            return None
        # Initialize without passing down system proxies if they are causing issues
        _client = AsyncGroq(api_key=api_key)
    return _client


# Using Llama 3 for high speed and reasoning
MODEL_ID = "llama-3.3-70b-versatile"


async def get_recommendations(customer_profile: dict, products: list[dict]) -> dict:
    """Generate personalized product recommendations using Groq."""
    client = _get_client()
    if not client:
        return _mock_recommendations(customer_profile, products)

    prompt = f"""You are ShelfIQ, a high-speed AI retail recommendation engine. 
Based on the customer profile and available products, generate personalized product recommendations.

CUSTOMER PROFILE:
- Name: {customer_profile.get('name', 'Unknown')}
- Segment: {customer_profile.get('segment', 'General')}
- Preferred Categories: {', '.join(customer_profile.get('preferred_categories', []))}
- Purchase History (Product IDs): {', '.join(customer_profile.get('purchase_history', []))}

AVAILABLE PRODUCTS:
{json.dumps([{k: v for k, v in p.items() if k in ['id', 'name', 'category', 'price']} for p in products[:20]], indent=2)}

Please respond with a JSON object containing:
{{
    "recommendations": [
        {{
            "product_id": "...",
            "product_name": "...",
            "reason": "Personalized reason",
            "confidence": 0.0-1.0,
            "category": "..."
        }}
    ],
    "reasoning": "Strategy explanation"
}}

Respond with ONLY the JSON object."""

    try:
        response = await client.chat.completions.create(
            model=MODEL_ID,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
            response_format={"type": "json_object"}
        )
        return json.loads(response.choices[0].message.content)
    except Exception as e:
        logger.error(f"Groq recommendation error: {e}")
        return _mock_recommendations(customer_profile, products)


async def analyze_sentiment(reviews: list[str]) -> dict:
    """Analyze customer review sentiment using Groq."""
    client = _get_client()
    if not client:
        return _mock_sentiment(reviews)

    prompt = f"""Analyze these retail reviews and provide sentiment analysis in JSON:
REVIEWS: {json.dumps(reviews)}

Return JSON:
{{
    "results": [{{ "review": "...", "sentiment": "pos/neg/neu", "score": 0-1, "key_themes": [], "actionable_insight": "..." }}],
    "overall_sentiment": "positive/negative/mixed",
    "summary": "..."
}}"""

    try:
        response = await client.chat.completions.create(
            model=MODEL_ID,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.3,
            response_format={"type": "json_object"}
        )
        return json.loads(response.choices[0].message.content)
    except Exception as e:
        logger.error(f"Groq sentiment error: {e}")
        return _mock_sentiment(reviews)


async def forecast_demand(product: dict, sales_history: list[dict], days_ahead: int = 30) -> dict:
    """Generate demand forecast using Groq."""
    client = _get_client()
    if not client:
        return _mock_forecast(product, days_ahead)

    daily_sales = {}
    for s in sales_history:
        daily_sales[s["date"]] = daily_sales.get(s["date"], 0) + s["quantity"]
    recent = dict(list(sorted(daily_sales.items()))[-20:])

    prompt = f"""Forecast demand for {product['name']} for {days_ahead} days based on recent daily sales: {json.dumps(recent)}

Return JSON:
{{
    "forecast": [{{ "day": 1, "predicted_demand": 10, "lower_bound": 8, "upper_bound": 12 }}],
    "insights": "...",
    "confidence": 0.8,
    "recommended_reorder_qty": 50,
    "days_until_stockout": 5
}}"""

    try:
        response = await client.chat.completions.create(
            model=MODEL_ID,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.4,
            response_format={"type": "json_object"}
        )
        return json.loads(response.choices[0].message.content)
    except Exception as e:
        logger.error(f"Groq forecast error: {e}")
        return _mock_forecast(product, days_ahead)


async def chat_with_assistant(message: str, conversation_history: list[dict], products: list[dict], customer_context: dict = None) -> dict:
    """Conversational AI shopping assistant powered by Groq."""
    client = _get_client()
    if not client:
        return _mock_chat(message)

    system_msg = f"You are ShelfIQ Assistant. Help customers with these products: {json.dumps(products[:10])}. Support context: {json.dumps(customer_context)}. Respond in JSON: 'reply', 'suggested_products' (list of {{id, name, reason}}), and 'action'."

    msgs = [{"role": "system", "content": system_msg}]
    for msg in conversation_history[-5:]:
        msgs.append({"role": "user" if msg["role"] == "user" else "assistant", "content": msg["content"]})
    msgs.append({"role": "user", "content": message})

    try:
        response = await client.chat.completions.create(
            model=MODEL_ID,
            messages=msgs,
            temperature=0.8,
            response_format={"type": "json_object"}
        )
        return json.loads(response.choices[0].message.content)
    except Exception as e:
        logger.error(f"Groq chat error: {e}")
        return _mock_chat(message)


# ─── Mock Fallbacks ──────────────────────────────────────────────────────────

def _mock_recommendations(customer, products):
    return {"recommendations": [{"product_id": p["id"], "product_name": p["name"], "reason": "Trending item", "confidence": 0.9} for p in products[:4]], "reasoning": "Offline mode payload."}

def _mock_sentiment(reviews):
    return {"results": [], "overall_sentiment": "positive", "summary": "Offline sentiment results."}

def _mock_forecast(product, days):
    return {"forecast": [{"day": i, "predicted_demand": 10, "lower_bound": 8, "upper_bound": 12} for i in range(1, days+1)], "insights": "Steady demand.", "confidence": 0.7, "recommended_reorder_qty": 40, "days_until_stockout": 14}

def _mock_chat(message):
    return {"reply": "I'm offline but I recommend our Organic Avocados!", "suggested_products": [{"id": "PRD001", "name": "Organic Avocado", "reason": "Fresh choice"}], "action": None}
