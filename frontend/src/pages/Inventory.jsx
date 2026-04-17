import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  ArrowRight, 
  Box, 
  RefreshCw, 
  MoreHorizontal,
  ChevronDown,
  Info
} from 'lucide-react';

const Inventory = ({ generatePO }) => {
  const [inventory, setInventory] = useState(null);
  const [alerts, setAlerts] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState('All Categories');

  useEffect(() => {
    Promise.all([
      fetch('/api/inventory/').then(res => res.json()),
      fetch('/api/inventory/alerts').then(res => res.json()),
      fetch('/api/inventory/categories').then(res => res.json())
    ]).then(([invData, alertData, catData]) => {
      setInventory(invData);
      setAlerts(alertData);
      setCategories(catData.categories);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Scanning warehouse...</p>
      </div>
    );
  }

  return (
    <div className="inventory-page">
      <div className="metrics-grid" style={{ marginBottom: '32px' }}>
        <div className="metric-card blue">
          <div className="metric-card-label">Total Inventory Value</div>
          <div className="metric-card-value">${inventory.total_stock_value.toLocaleString()}</div>
          <div className="metric-card-label">{inventory.total_products} Active SKUs</div>
        </div>
        <div className="metric-card rose">
          <div className="metric-card-label">Critical Alerts</div>
          <div className="metric-card-value">{alerts.summary.critical}</div>
          <div className="metric-card-label">Requiring Action</div>
        </div>
        <div className="metric-card amber">
          <div className="metric-card-label">Low Stock Warnings</div>
          <div className="metric-card-value">{alerts.summary.warning}</div>
          <div className="metric-card-label">Expected Stockout: <span style={{ color: 'var(--accent-rose)' }}>3d</span></div>
        </div>
        <div className="metric-card green">
          <div className="metric-card-label">Average Turnover</div>
          <div className="metric-card-value">12.4x</div>
          <div className="metric-card-label">Annually</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: '32px' }}>
        <div className="data-table-container animate-in">
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Stock Status Radar</h3>
            <div style={{ display: 'flex', gap: '10px' }}>
              <select 
                className="select" 
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option>All Categories</option>
                {categories.map(c => <option key={c.category} value={c.category}>{c.category}</option>)}
              </select>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Product / SKU</th>
                <th>Category</th>
                <th>In Stock</th>
                <th>Reserved</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {inventory.products.map((product) => {
                const stockRatio = product.stock / product.reorder_level;
                const status = stockRatio <= 0.5 ? 'critical' : stockRatio <= 1.0 ? 'warning' : 'healthy';
                
                return (
                  <tr key={product.id}>
                    <td>
                      <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{product.name}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{product.sku}</div>
                    </td>
                    <td>{product.category}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontWeight: '700', minWidth: '30px' }}>{product.stock}</span>
                        <div className="stock-bar">
                          <div 
                            className={`stock-bar-fill ${status}`}
                            style={{ width: `${Math.min(100, (product.stock / (product.reorder_level * 2)) * 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td>{Math.floor(product.stock * 0.1)}</td>
                    <td>
                      <span className={`badge ${status === 'critical' ? 'danger' : status === 'warning' ? 'warning' : 'success'}`}>
                        {status === 'critical' ? 'Urgent Reorder' : status === 'warning' ? 'Low Stock' : 'Stable'}
                      </span>
                    </td>
                    <td>
                      <button className="btn-ghost" style={{ padding: '4px' }}><MoreHorizontal size={18} /></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <aside className="animate-in-delay-1">
          <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <AlertTriangle size={20} className="rose" style={{ color: 'var(--accent-rose)' }} />
            Priority Alerts
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {alerts.alerts.map((alert, idx) => (
              <div key={idx} className={`alert-card ${alert.severity}`}>
                <div className={`alert-icon ${alert.severity}`}>
                  {alert.alert_type === 'CRITICAL' ? <AlertTriangle size={18} /> : <Box size={18} />}
                </div>
                <div className="alert-content">
                  <div className="alert-title">{alert.product_name}</div>
                  <div className="alert-description">{alert.recommendation}</div>
                  <div className="alert-meta">
                    <span>Stock: {alert.current_stock}</span>
                    <span>Level: {alert.reorder_level}</span>
                  </div>
                  <button 
                    className="btn-secondary btn-sm" 
                    style={{ width: '100%', marginTop: '12px', justifyContent: 'center' }}
                    onClick={() => generatePO(alert.product_name)}
                  >
                    Generate PO
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="chart-card" style={{ marginTop: '32px' }}>
            <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '16px' }}>Category Distribution</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {categories.slice(0, 5).map((cat, idx) => (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                    <span>{cat.category}</span>
                    <span style={{ fontWeight: '700' }}>{cat.total_stock} units</span>
                  </div>
                  <div className="stock-bar" style={{ height: '4px' }}>
                    <div 
                      className="stock-bar-fill healthy" 
                      style={{ 
                        width: `${(cat.total_stock / Math.max(...categories.map(c => c.total_stock))) * 100}%`,
                        background: ['var(--accent-blue)', 'var(--accent-purple)', 'var(--accent-emerald)', 'var(--accent-amber)', 'var(--accent-rose)'][idx % 5]
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Inventory;
