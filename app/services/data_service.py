"""Mock retail data service for ShelfIQ.

Provides realistic product catalog, sales history, customer reviews,
and customer profiles for demonstration purposes.
"""

import random
from datetime import datetime, timedelta


# ─── Product Catalog ─────────────────────────────────────────────────────────

PRODUCTS = [
    {
        "id": "PRD001", "name": "Organic Avocado (Pack of 4)", "category": "Fresh Produce",
        "price": 5.99, "stock": 145, "reorder_level": 50,
        "image_url": "/api/placeholder/avocado", "description": "Premium organic Hass avocados, perfectly ripe and ready to eat.",
        "rating": 4.6, "reviews_count": 234, "supplier": "GreenFields Organic", "sku": "FP-AVO-004"
    },
    {
        "id": "PRD002", "name": "Artisan Sourdough Bread", "category": "Bakery",
        "price": 6.49, "stock": 38, "reorder_level": 40,
        "image_url": "/api/placeholder/bread", "description": "Handcrafted sourdough with a crispy crust and soft interior. 48-hour fermented.",
        "rating": 4.8, "reviews_count": 189, "supplier": "Heritage Bakers", "sku": "BK-SDB-001"
    },
    {
        "id": "PRD003", "name": "Cold-Pressed Orange Juice 1L", "category": "Beverages",
        "price": 7.99, "stock": 200, "reorder_level": 60,
        "image_url": "/api/placeholder/juice", "description": "Freshly cold-pressed from Valencia oranges. No added sugar.",
        "rating": 4.5, "reviews_count": 312, "supplier": "SunBurst Juicery", "sku": "BV-OJ-001"
    },
    {
        "id": "PRD004", "name": "Free-Range Chicken Breast 500g", "category": "Meat & Poultry",
        "price": 9.99, "stock": 12, "reorder_level": 30,
        "image_url": "/api/placeholder/chicken", "description": "Ethically raised free-range chicken breast. Hormone and antibiotic free.",
        "rating": 4.7, "reviews_count": 156, "supplier": "Countryside Farms", "sku": "MP-CHK-002"
    },
    {
        "id": "PRD005", "name": "Aged Parmesan Cheese 200g", "category": "Dairy",
        "price": 12.99, "stock": 85, "reorder_level": 25,
        "image_url": "/api/placeholder/cheese", "description": "24-month aged Italian Parmigiano-Reggiano. Rich, nutty flavor.",
        "rating": 4.9, "reviews_count": 278, "supplier": "Tuscany Imports", "sku": "DY-PRM-001"
    },
    {
        "id": "PRD006", "name": "Organic Quinoa 500g", "category": "Pantry",
        "price": 4.49, "stock": 310, "reorder_level": 80,
        "image_url": "/api/placeholder/quinoa", "description": "Triple-washed organic white quinoa. High in protein and fiber.",
        "rating": 4.4, "reviews_count": 198, "supplier": "Andean Harvest", "sku": "PN-QNA-001"
    },
    {
        "id": "PRD007", "name": "Wild Caught Salmon Fillet 300g", "category": "Seafood",
        "price": 14.99, "stock": 8, "reorder_level": 20,
        "image_url": "/api/placeholder/salmon", "description": "Fresh Atlantic wild-caught salmon. Rich in Omega-3 fatty acids.",
        "rating": 4.8, "reviews_count": 145, "supplier": "Nordic Seas Co.", "sku": "SF-SAL-001"
    },
    {
        "id": "PRD008", "name": "Dark Chocolate 72% Cocoa Bar", "category": "Snacks",
        "price": 3.99, "stock": 420, "reorder_level": 100,
        "image_url": "/api/placeholder/chocolate", "description": "Single-origin Belgian dark chocolate. Smooth and intense.",
        "rating": 4.7, "reviews_count": 567, "supplier": "Belga Confections", "sku": "SN-CHO-003"
    },
    {
        "id": "PRD009", "name": "Extra Virgin Olive Oil 500ml", "category": "Pantry",
        "price": 11.49, "stock": 165, "reorder_level": 40,
        "image_url": "/api/placeholder/oliveoil", "description": "First cold-pressed extra virgin olive oil from Kalamata, Greece.",
        "rating": 4.6, "reviews_count": 223, "supplier": "Aegean Gold", "sku": "PN-OIL-002"
    },
    {
        "id": "PRD010", "name": "Greek Yogurt 500g", "category": "Dairy",
        "price": 4.99, "stock": 92, "reorder_level": 45,
        "image_url": "/api/placeholder/yogurt", "description": "Thick and creamy Greek-style yogurt. High in protein, low in fat.",
        "rating": 4.5, "reviews_count": 345, "supplier": "Olympus Dairy", "sku": "DY-GYG-001"
    },
    {
        "id": "PRD011", "name": "Organic Baby Spinach 250g", "category": "Fresh Produce",
        "price": 3.49, "stock": 55, "reorder_level": 60,
        "image_url": "/api/placeholder/spinach", "description": "Tender organic baby spinach leaves. Pre-washed and ready to eat.",
        "rating": 4.3, "reviews_count": 167, "supplier": "GreenFields Organic", "sku": "FP-SPN-001"
    },
    {
        "id": "PRD012", "name": "Sparkling Water (12-Pack)", "category": "Beverages",
        "price": 8.99, "stock": 280, "reorder_level": 70,
        "image_url": "/api/placeholder/water", "description": "Naturally carbonated mineral water. Zero calories, crisp taste.",
        "rating": 4.4, "reviews_count": 412, "supplier": "Alpine Springs", "sku": "BV-SPW-012"
    },
    {
        "id": "PRD013", "name": "Almond Butter 340g", "category": "Pantry",
        "price": 9.99, "stock": 130, "reorder_level": 35,
        "image_url": "/api/placeholder/almondbutter", "description": "Creamy roasted almond butter. Single ingredient, no additives.",
        "rating": 4.6, "reviews_count": 189, "supplier": "NutCraft Co.", "sku": "PN-ALB-001"
    },
    {
        "id": "PRD014", "name": "Wagyu Beef Burger Patties (4-Pack)", "category": "Meat & Poultry",
        "price": 18.99, "stock": 25, "reorder_level": 15,
        "image_url": "/api/placeholder/wagyu", "description": "Premium American Wagyu beef patties. Perfectly marbled for grilling.",
        "rating": 4.9, "reviews_count": 89, "supplier": "Prime Select Meats", "sku": "MP-WGY-004"
    },
    {
        "id": "PRD015", "name": "Matcha Green Tea Powder 100g", "category": "Beverages",
        "price": 16.99, "stock": 75, "reorder_level": 20,
        "image_url": "/api/placeholder/matcha", "description": "Ceremonial grade Japanese matcha. Stone-ground, vibrant green.",
        "rating": 4.7, "reviews_count": 234, "supplier": "Uji Tea House", "sku": "BV-MCH-001"
    },
    {
        "id": "PRD016", "name": "Gluten-Free Pasta 500g", "category": "Pantry",
        "price": 5.49, "stock": 190, "reorder_level": 50,
        "image_url": "/api/placeholder/pasta", "description": "Brown rice and quinoa blend pasta. Great texture, certified gluten-free.",
        "rating": 4.2, "reviews_count": 156, "supplier": "Libera Foods", "sku": "PN-GFP-001"
    },
]

# ─── Customer Reviews ────────────────────────────────────────────────────────

REVIEWS = [
    {"id": "REV001", "product_id": "PRD001", "customer_name": "Sarah M.", "rating": 5,
     "comment": "These avocados are always perfectly ripe! Best I've found at any grocery store. Will keep buying.", "date": "2026-04-10"},
    {"id": "REV002", "product_id": "PRD001", "customer_name": "James K.", "rating": 3,
     "comment": "Hit or miss quality. Some were brown inside. Packaging could be better to prevent bruising.", "date": "2026-04-08"},
    {"id": "REV003", "product_id": "PRD002", "customer_name": "Emily R.", "rating": 5,
     "comment": "Absolutely incredible sourdough! The crust is perfectly crispy and the tang is just right. Best bakery bread I've had.", "date": "2026-04-12"},
    {"id": "REV004", "product_id": "PRD003", "customer_name": "Michael P.", "rating": 4,
     "comment": "Great taste but a bit pricey for juice. The freshness is noticeable though - much better than concentrate.", "date": "2026-04-11"},
    {"id": "REV005", "product_id": "PRD004", "customer_name": "Lisa W.", "rating": 5,
     "comment": "You can really taste the quality difference with free-range. Tender and juicy every time.", "date": "2026-04-09"},
    {"id": "REV006", "product_id": "PRD005", "customer_name": "David C.", "rating": 5,
     "comment": "Authentic Italian parmesan. The aging process makes all the difference. Perfect for pasta and risotto.", "date": "2026-04-13"},
    {"id": "REV007", "product_id": "PRD007", "customer_name": "Anna T.", "rating": 4,
     "comment": "Fresh and delicious salmon but it was out of stock last two times I visited. Please keep more in inventory!", "date": "2026-04-07"},
    {"id": "REV008", "product_id": "PRD008", "customer_name": "Robert H.", "rating": 5,
     "comment": "Best dark chocolate bar I've ever had. Smooth, not too bitter, and the cocoa flavor is rich. Addictive!", "date": "2026-04-14"},
    {"id": "REV009", "product_id": "PRD008", "customer_name": "Nina S.", "rating": 4,
     "comment": "Love the flavor but wish they offered a sugar-free version. Still my go-to treat.", "date": "2026-04-06"},
    {"id": "REV010", "product_id": "PRD010", "customer_name": "Chris L.", "rating": 2,
     "comment": "Was watery and thin compared to what I expected from 'Greek' yogurt. Disappointing texture.", "date": "2026-04-05"},
    {"id": "REV011", "product_id": "PRD011", "customer_name": "Patricia O.", "rating": 1,
     "comment": "Found wilted leaves in my bag. The expiry was fine but quality was clearly poor. Won't buy again.", "date": "2026-04-04"},
    {"id": "REV012", "product_id": "PRD014", "customer_name": "Thomas B.", "rating": 5,
     "comment": "These Wagyu patties are restaurant quality! Perfectly marbled and incredibly juicy. Worth every penny.", "date": "2026-04-15"},
    {"id": "REV013", "product_id": "PRD015", "customer_name": "Yuki N.", "rating": 5,
     "comment": "Exceptional ceremonial grade matcha. Beautiful color and smooth taste. As good as what I've had in Japan.", "date": "2026-04-12"},
    {"id": "REV014", "product_id": "PRD009", "customer_name": "Marco R.", "rating": 4,
     "comment": "Great olive oil for the price point. Fruity and peppery finish. Not quite Tuscan quality but close.", "date": "2026-04-10"},
    {"id": "REV015", "product_id": "PRD016", "customer_name": "Karen F.", "rating": 3,
     "comment": "Decent for gluten-free pasta but still a bit gummy when cooked. Seasoning helps mask the texture.", "date": "2026-04-09"},
    {"id": "REV016", "product_id": "PRD002", "customer_name": "Jake D.", "rating": 4,
     "comment": "Really good bread but it goes stale quickly. Need to eat it within a day or two. Toasts well though!", "date": "2026-04-11"},
    {"id": "REV017", "product_id": "PRD006", "customer_name": "Michelle G.", "rating": 5,
     "comment": "Perfect fluffy quinoa every time. Love that it's pre-washed. Great base for meal prep bowls.", "date": "2026-04-13"},
    {"id": "REV018", "product_id": "PRD012", "customer_name": "Steve A.", "rating": 5,
     "comment": "Best sparkling water on the market. Fine bubbles, clean taste, great value in the 12-pack.", "date": "2026-04-14"},
]

# ─── Customer Profiles ────────────────────────────────────────────────────────

CUSTOMERS = [
    {
        "id": "CUST001", "name": "Sarah Mitchell", "segment": "Health Enthusiast",
        "total_spend": 1245.50, "visit_frequency": "3x/week",
        "preferred_categories": ["Fresh Produce", "Dairy", "Beverages"],
        "purchase_history": ["PRD001", "PRD003", "PRD010", "PRD011", "PRD006"],
        "loyalty_tier": "Gold"
    },
    {
        "id": "CUST002", "name": "James Kim", "segment": "Gourmet Foodie",
        "total_spend": 2890.75, "visit_frequency": "2x/week",
        "preferred_categories": ["Meat & Poultry", "Dairy", "Seafood", "Pantry"],
        "purchase_history": ["PRD005", "PRD007", "PRD014", "PRD009", "PRD002"],
        "loyalty_tier": "Platinum"
    },
    {
        "id": "CUST003", "name": "Emily Roberts", "segment": "Budget-Conscious Family",
        "total_spend": 678.30, "visit_frequency": "1x/week",
        "preferred_categories": ["Pantry", "Bakery", "Snacks", "Beverages"],
        "purchase_history": ["PRD006", "PRD016", "PRD008", "PRD012", "PRD002"],
        "loyalty_tier": "Silver"
    },
    {
        "id": "CUST004", "name": "Michael Patel", "segment": "Premium Buyer",
        "total_spend": 3450.00, "visit_frequency": "4x/week",
        "preferred_categories": ["Seafood", "Meat & Poultry", "Beverages"],
        "purchase_history": ["PRD007", "PRD014", "PRD015", "PRD004", "PRD003"],
        "loyalty_tier": "Platinum"
    },
]


def _generate_sales_data():
    """Generate 90 days of realistic sales history with seasonal patterns."""
    sales = []
    base_date = datetime(2026, 1, 17)

    for day_offset in range(90):
        current_date = base_date + timedelta(days=day_offset)
        day_of_week = current_date.weekday()

        # Weekend boost
        weekend_multiplier = 1.4 if day_of_week >= 5 else 1.0

        for product in PRODUCTS:
            # Base daily sales vary by category
            category_base = {
                "Fresh Produce": 18, "Bakery": 14, "Beverages": 22,
                "Meat & Poultry": 10, "Dairy": 16, "Pantry": 12,
                "Seafood": 6, "Snacks": 25,
            }
            base_qty = category_base.get(product["category"], 10)

            # Add trend (slight growth over 90 days)
            trend = 1 + (day_offset / 90) * 0.15

            # Add weekly seasonality
            seasonal = 1 + 0.1 * (1 if day_of_week in [2, 5, 6] else 0)

            # Random noise
            noise = random.uniform(0.7, 1.3)

            quantity = max(1, int(base_qty * weekend_multiplier * trend * seasonal * noise))
            revenue = round(quantity * product["price"] * random.uniform(0.95, 1.05), 2)

            sales.append({
                "date": current_date.strftime("%Y-%m-%d"),
                "product_id": product["id"],
                "product_name": product["name"],
                "category": product["category"],
                "quantity": quantity,
                "revenue": revenue,
            })

    return sales


# Pre-generate sales data (cached)
_sales_cache = None


def get_products():
    """Return all products."""
    return PRODUCTS


def get_product(product_id: str):
    """Return a single product by ID."""
    for p in PRODUCTS:
        if p["id"] == product_id:
            return p
    return None


def get_reviews(product_id: str = None):
    """Return reviews, optionally filtered by product."""
    if product_id:
        return [r for r in REVIEWS if r["product_id"] == product_id]
    return REVIEWS


def get_customers():
    """Return all customer profiles."""
    return CUSTOMERS


def get_customer(customer_id: str):
    """Return a single customer by ID."""
    for c in CUSTOMERS:
        if c["id"] == customer_id:
            return c
    return None


def get_sales_data():
    """Return generated sales data (cached)."""
    global _sales_cache
    if _sales_cache is None:
        random.seed(42)  # Reproducible data
        _sales_cache = _generate_sales_data()
    return _sales_cache


def get_sales_summary():
    """Return aggregated sales metrics."""
    sales = get_sales_data()
    total_revenue = sum(s["revenue"] for s in sales)
    total_orders = len(set(s["date"] for s in sales))
    total_units = sum(s["quantity"] for s in sales)
    avg_order_value = total_revenue / total_orders if total_orders else 0

    # Last 30 days vs previous 30 days
    recent = [s for s in sales if s["date"] >= "2026-03-18"]
    previous = [s for s in sales if "2026-02-16" <= s["date"] < "2026-03-18"]
    recent_rev = sum(s["revenue"] for s in recent)
    prev_rev = sum(s["revenue"] for s in previous)
    revenue_growth = ((recent_rev - prev_rev) / prev_rev * 100) if prev_rev else 0

    # Category breakdown
    category_revenue = {}
    for s in sales:
        cat = s["category"]
        category_revenue[cat] = category_revenue.get(cat, 0) + s["revenue"]

    # Daily revenue for chart (last 30 days)
    daily_revenue = {}
    for s in recent:
        daily_revenue[s["date"]] = daily_revenue.get(s["date"], 0) + s["revenue"]

    daily_chart = [{"date": d, "revenue": round(v, 2)} for d, v in sorted(daily_revenue.items())]

    return {
        "total_revenue": round(total_revenue, 2),
        "total_orders": total_orders,
        "total_units": total_units,
        "avg_order_value": round(avg_order_value, 2),
        "revenue_growth": round(revenue_growth, 1),
        "category_breakdown": [{"category": k, "revenue": round(v, 2)} for k, v in sorted(category_revenue.items(), key=lambda x: -x[1])],
        "daily_revenue": daily_chart,
        "top_products": _get_top_products(sales),
    }


def _get_top_products(sales):
    """Get top 5 products by revenue."""
    product_revenue = {}
    for s in sales:
        pid = s["product_id"]
        product_revenue[pid] = product_revenue.get(pid, 0) + s["revenue"]

    sorted_products = sorted(product_revenue.items(), key=lambda x: -x[1])[:5]
    result = []
    for pid, rev in sorted_products:
        product = get_product(pid)
        if product:
            result.append({
                "id": pid,
                "name": product["name"],
                "revenue": round(rev, 2),
                "category": product["category"],
            })
    return result


def get_inventory_alerts():
    """Generate inventory alerts for products near or below reorder level."""
    alerts = []
    for product in PRODUCTS:
        stock_ratio = product["stock"] / product["reorder_level"]
        if stock_ratio <= 0.5:
            alerts.append({
                "product_id": product["id"],
                "product_name": product["name"],
                "current_stock": product["stock"],
                "reorder_level": product["reorder_level"],
                "alert_type": "CRITICAL",
                "severity": "high",
                "recommendation": f"Immediately reorder {product['reorder_level'] * 3} units from {product['supplier']}. Current stock critically low.",
                "category": product["category"],
                "supplier": product["supplier"],
            })
        elif stock_ratio <= 1.0:
            alerts.append({
                "product_id": product["id"],
                "product_name": product["name"],
                "current_stock": product["stock"],
                "reorder_level": product["reorder_level"],
                "alert_type": "LOW_STOCK",
                "severity": "medium",
                "recommendation": f"Schedule reorder of {product['reorder_level'] * 2} units from {product['supplier']} within 48 hours.",
                "category": product["category"],
                "supplier": product["supplier"],
            })
        elif stock_ratio >= 5.0:
            alerts.append({
                "product_id": product["id"],
                "product_name": product["name"],
                "current_stock": product["stock"],
                "reorder_level": product["reorder_level"],
                "alert_type": "OVERSTOCK",
                "severity": "low",
                "recommendation": f"Consider running a promotion. Current stock is {stock_ratio:.1f}x the reorder level.",
                "category": product["category"],
                "supplier": product["supplier"],
            })
    return sorted(alerts, key=lambda x: {"high": 0, "medium": 1, "low": 2}[x["severity"]])


def get_category_inventory():
    """Get inventory summary by category."""
    categories = {}
    for p in PRODUCTS:
        cat = p["category"]
        if cat not in categories:
            categories[cat] = {"category": cat, "total_stock": 0, "product_count": 0, "total_value": 0}
        categories[cat]["total_stock"] += p["stock"]
        categories[cat]["product_count"] += 1
        categories[cat]["total_value"] += round(p["stock"] * p["price"], 2)
    return list(categories.values())
