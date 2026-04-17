import React, { useState, useEffect } from 'react';
import { Star, Filter, ShoppingCart, Sparkles, ChevronRight } from 'lucide-react';

const RecommendationItem = ({ product, rank }) => (
  <div className="reco-card animate-in">
    <div className="reco-rank">{rank}</div>
    <div className="reco-info">
      <div className="reco-name">{product.product_name}</div>
      <div className="reco-reason">{product.reason}</div>
    </div>
    <div className="reco-confidence">
      <div className="reco-confidence-value">{Math.round(product.confidence * 100)}%</div>
      <div className="reco-confidence-label">Match</div>
    </div>
  </div>
);

const ProductCard = ({ product, addToCart }) => (
  <div className="product-card animate-in">
    <div className="product-card-image">
      {product.category === 'Fresh Produce' && '🥑'}
      {product.category === 'Bakery' && '🥖'}
      {product.category === 'Beverages' && '🧃'}
      {product.category === 'Meat & Poultry' && '🍗'}
      {product.category === 'Dairy' && '🧀'}
      {product.category === 'Pantry' && '🥫'}
      {product.category === 'Seafood' && '🐟'}
      {product.category === 'Snacks' && '🍫'}
    </div>
    <div className="product-card-body">
      <div className="product-card-category">{product.category}</div>
      <div className="product-card-name">{product.name}</div>
      <div className="product-card-desc">{product.description}</div>
      <div className="product-card-footer">
        <div className="product-card-price">${product.price.toFixed(2)}</div>
        <div className="product-card-rating">
          <Star size={14} fill="var(--accent-amber)" />
          {product.rating}
        </div>
      </div>
      <button 
        className="btn-secondary btn-sm" 
        style={{ width: '100%', marginTop: '16px', justifyContent: 'center' }}
        onClick={() => addToCart(product)}
      >
        Add to Order
      </button>
    </div>
  </div>
);

const Products = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    Promise.all([
      fetch('/api/inventory/').then(res => res.json()),
      fetch('/api/recommendations/').then(res => res.json())
    ]).then(([inventoryData, recoData]) => {
      setProducts(inventoryData.products);
      setRecommendations(recoData);
      setLoading(false);
    });
  }, []);

  const categories = ['All', ...new Set(products.map(p => p.category))];
  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Personalizing your view...</p>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '32px' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div className="tabs">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  className={`tab ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button className="btn-secondary">
              <Filter size={18} />
              Filter
            </button>
          </div>

          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))}
          </div>
        </div>

        <aside>
          <div className="chart-card" style={{ position: 'sticky', top: '32px' }}>
            <div className="chart-card-header" style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(167, 139, 250, 0.1)', color: 'var(--accent-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Sparkles size={18} />
                </div>
                <div>
                  <h3 className="chart-card-title">AI Picks for You</h3>
                  <p className="chart-card-subtitle">Based on history: {recommendations.customer.name}</p>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recommendations.recommendations.map((reco, idx) => (
                <RecommendationItem key={reco.product_id} product={reco} rank={idx + 1} />
              ))}
            </div>

            <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(56, 189, 248, 0.05)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
                AI Strategy
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                {recommendations.reasoning}
              </p>
            </div>

            <button 
              className="btn-primary" 
              style={{ width: '100%', marginTop: '20px', justifyContent: 'center' }}
              onClick={() => addToCart({ name: "AI Rule Profile", id: "RULE" })}
            >
              Configure AI Rules
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Products;
