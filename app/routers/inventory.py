"""Inventory management API routes."""

from fastapi import APIRouter
from app.services import data_service

router = APIRouter(prefix="/api/inventory", tags=["Inventory"])


@router.get("/")
async def get_inventory():
    """Get full product inventory with stock levels."""
    products = data_service.get_products()
    return {
        "products": products,
        "total_products": len(products),
        "total_stock_value": round(sum(p["stock"] * p["price"] for p in products), 2),
    }


@router.get("/alerts")
async def get_inventory_alerts():
    """Get smart inventory alerts (low stock, overstock, critical)."""
    alerts = data_service.get_inventory_alerts()
    critical = sum(1 for a in alerts if a["severity"] == "high")
    warning = sum(1 for a in alerts if a["severity"] == "medium")
    return {
        "alerts": alerts,
        "summary": {
            "critical": critical,
            "warning": warning,
            "info": len(alerts) - critical - warning,
            "total": len(alerts),
        }
    }


@router.get("/categories")
async def get_category_inventory():
    """Get inventory breakdown by category."""
    return {"categories": data_service.get_category_inventory()}
