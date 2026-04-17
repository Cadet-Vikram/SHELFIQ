"""Analytics and forecasting API routes."""

from fastapi import APIRouter
from app.services import gemini_service, data_service

router = APIRouter(prefix="/api/analytics", tags=["Analytics"])


@router.get("/dashboard")
async def get_dashboard_metrics():
    """Get aggregated dashboard metrics and KPIs."""
    summary = data_service.get_sales_summary()
    alerts = data_service.get_inventory_alerts()
    products = data_service.get_products()

    return {
        **summary,
        "active_alerts": len(alerts),
        "critical_alerts": sum(1 for a in alerts if a["severity"] == "high"),
        "total_products": len(products),
        "total_customers": len(data_service.get_customers()),
        "avg_rating": round(sum(p["rating"] for p in products) / len(products), 2),
    }


@router.get("/sales")
async def get_sales_data(product_id: str = None, category: str = None):
    """Get sales data, optionally filtered by product or category."""
    sales = data_service.get_sales_data()
    if product_id:
        sales = [s for s in sales if s["product_id"] == product_id]
    if category:
        sales = [s for s in sales if s["category"] == category]

    # Aggregate by date
    daily = {}
    for s in sales:
        d = s["date"]
        if d not in daily:
            daily[d] = {"date": d, "quantity": 0, "revenue": 0}
        daily[d]["quantity"] += s["quantity"]
        daily[d]["revenue"] += s["revenue"]

    result = sorted(daily.values(), key=lambda x: x["date"])
    # Round revenue
    for r in result:
        r["revenue"] = round(r["revenue"], 2)

    return {"sales": result[-30:]}  # Last 30 days


@router.get("/forecast/{product_id}")
async def get_demand_forecast(product_id: str, days_ahead: int = 30):
    """Get AI-powered demand forecast for a product."""
    product = data_service.get_product(product_id)
    if not product:
        return {"error": "Product not found"}

    sales = data_service.get_sales_data()
    product_sales = [s for s in sales if s["product_id"] == product_id]

    forecast = await gemini_service.forecast_demand(product, product_sales, days_ahead)
    return {"product": product, **forecast}


@router.get("/sentiment")
async def get_sentiment_analysis(product_id: str = None):
    """Get AI-powered sentiment analysis of customer reviews."""
    reviews = data_service.get_reviews(product_id)
    review_texts = [r["comment"] for r in reviews]

    if not review_texts:
        return {"error": "No reviews found"}

    analysis = await gemini_service.analyze_sentiment(review_texts)
    return {
        "product_id": product_id,
        "reviews_analyzed": len(review_texts),
        "raw_reviews": reviews,
        **analysis,
    }


@router.get("/categories")
async def get_category_analytics():
    """Get sales analytics broken down by category."""
    sales = data_service.get_sales_data()
    categories = {}
    for s in sales:
        cat = s["category"]
        if cat not in categories:
            categories[cat] = {"category": cat, "total_revenue": 0, "total_units": 0, "order_count": 0}
        categories[cat]["total_revenue"] += s["revenue"]
        categories[cat]["total_units"] += s["quantity"]
        categories[cat]["order_count"] += 1

    result = sorted(categories.values(), key=lambda x: -x["total_revenue"])
    for r in result:
        r["total_revenue"] = round(r["total_revenue"], 2)

    return {"categories": result}
