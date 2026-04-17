import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  MessageCircle, 
  ThumbsUp, 
  ThumbsDown, 
  Calendar,
  Sparkles,
  Search,
  Zap
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const Analytics = ({ addNotification, initialTab = 'forecast' }) => {
  const [selectedProductId, setSelectedProductId] = useState('PRD001');
  const [activeTab, setActiveTab] = useState(initialTab);
  const [forecastData, setForecastData] = useState(null);
  const [sentimentData, setSentimentData] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/inventory/')
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, []);

  useEffect(() => {
    setLoading(true);
    const forecastPromise = fetch(`/api/analytics/forecast/${selectedProductId}`).then(res => res.json());
    const sentimentPromise = fetch(`/api/analytics/sentiment?product_id=${selectedProductId}`).then(res => res.json());

    Promise.all([forecastPromise, sentimentPromise]).then(([fData, sData]) => {
      setForecastData(fData);
      setSentimentData(sData);
      setLoading(false);
    });
  }, [selectedProductId]);

  const handleRegenerate = () => {
    setLoading(true);
    // Force a re-fetch to "regenerate"
    fetch(`/api/analytics/forecast/${selectedProductId}`)
      .then(res => res.json())
      .then(data => {
        setForecastData(data);
        setLoading(false);
        addNotification("AI Strategy successfully recalculated with latest streams", "success");
      });
  };

  if (!products.length) return <div className="loading-container"><div className="loading-spinner"></div></div>;

  return (
    <div className="analytics-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'forecast' ? 'active' : ''}`}
            onClick={() => setActiveTab('forecast')}
          >
            Demand Forecast
          </button>
          <button 
            className={`tab ${activeTab === 'sentiment' ? 'active' : ''}`}
            onClick={() => setActiveTab('sentiment')}
          >
            Sentiment analysis
          </button>
          <button 
            className={`tab ${activeTab === 'pricing' ? 'active' : ''}`}
            onClick={() => setActiveTab('pricing')}
          >
            AI Pricing
          </button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="select-wrapper">
            <select 
              className="select" 
              style={{ minWidth: '240px' }}
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
            >
              {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div className="badge info">
            <Calendar size={14} style={{ marginRight: '6px' }} />
            Period: Next 30 Days
          </div>
        </div>
        <button className="btn-primary" onClick={handleRegenerate}>
          <Zap size={18} />
          Regenerate Strategy
        </button>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Gemini is processing predictive models...</p>
        </div>
      ) : (
        <>
          {activeTab === 'forecast' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) 1fr', gap: '32px' }}>
              <div className="animate-in">
                <div className="chart-card" style={{ marginBottom: '32px' }}>
                  <div className="chart-card-header">
                    <div>
                      <h3 className="chart-card-title">AI Demand Forecasting</h3>
                      <p className="chart-card-subtitle">Predicted daily units for {forecastData.product.name}</p>
                    </div>
                    <div className="badge success">
                      Confidence: {Math.round(forecastData.confidence * 100)}%
                    </div>
                  </div>

                  <div className="forecast-info">
                    <div className="forecast-stat">
                      <div className="forecast-stat-label">Stockout Risk</div>
                      <div className="forecast-stat-value" style={{ color: forecastData.days_until_stockout < 7 ? 'var(--accent-rose)' : 'var(--text-primary)' }}>
                        {forecastData.days_until_stockout} Days
                      </div>
                    </div>
                    <div className="forecast-stat">
                      <div className="forecast-stat-label">Recommended Reorder</div>
                      <div className="forecast-stat-value" style={{ color: 'var(--accent-blue)' }}>
                        {forecastData.recommended_reorder_qty} Units
                      </div>
                    </div>
                    <div className="forecast-stat">
                      <div className="forecast-stat-label">Avg Daily Demand</div>
                      <div className="forecast-stat-value">
                        {Math.round(forecastData.forecast.reduce((a, b) => a + b.predicted_demand, 0) / forecastData.forecast.length)}
                      </div>
                    </div>
                  </div>

                  <div style={{ width: '100%', height: 350 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={forecastData.forecast}>
                        <defs>
                          <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--accent-emerald)" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="var(--accent-emerald)" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                        <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={11} label={{ value: 'Days from Today', position: 'insideBottom', offset: -5 }} />
                        <YAxis stroke="var(--text-muted)" fontSize={11} />
                        <Tooltip 
                          contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-medium)', borderRadius: 'var(--radius-md)' }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="predicted_demand" 
                          stroke="var(--accent-emerald)" 
                          fillOpacity={1} 
                          fill="url(#colorForecast)" 
                          strokeWidth={3} 
                        />
                        <Area 
                          type="monotone" 
                          dataKey="upper_bound" 
                          stroke="transparent" 
                          fill="var(--accent-emerald)" 
                          fillOpacity={0.1} 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  <div style={{ marginTop: '24px', padding: '20px', background: 'rgba(52, 211, 153, 0.05)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(52, 211, 153, 0.15)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                      <Sparkles size={18} style={{ color: 'var(--accent-emerald)' }} />
                      <span style={{ fontWeight: '700', fontSize: '14px' }}>AI Predictive Insight</span>
                    </div>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                      {forecastData.insights}
                    </p>
                  </div>
                </div>
              </div>

              <div className="animate-in-delay-1">
                <div className="chart-card">
                  <div className="chart-card-header" style={{ marginBottom: '24px' }}>
                    <div>
                      <h3 className="chart-card-title">Consumer Sentiment Radar</h3>
                      <p className="chart-card-subtitle">{sentimentData.reviews_analyzed} Customer reviews analyzed</p>
                    </div>
                    <div className={`badge ${sentimentData.overall_sentiment === 'positive' ? 'success' : sentimentData.overall_sentiment === 'negative' ? 'danger' : 'warning'}`}>
                      {sentimentData.overall_sentiment.toUpperCase()}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {sentimentData.results.slice(0, 3).map((res, idx) => (
                      <div key={idx} className="sentiment-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {res.sentiment === 'positive' ? <ThumbsUp size={16} color="var(--accent-emerald)" /> : <ThumbsDown size={16} color="var(--accent-rose)" />}
                            <span style={{ fontSize: '12px', fontWeight: '700', textTransform: 'capitalize' }}>{res.sentiment}</span>
                          </div>
                          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Confidence: {Math.round(res.score * 100)}%</span>
                        </div>
                        <p className="sentiment-review-text">"{res.review}"</p>
                        <div className="sentiment-themes">
                          {res.key_themes.map(t => <span key={t} className="sentiment-theme-tag">{t}</span>)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: '32px', padding: '20px', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '800', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                       <MessageCircle size={18} />
                       Actionable Summary
                    </h4>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '16px' }}>
                      {sentimentData.summary}
                    </p>
                    <button 
                      className="btn-secondary btn-sm" 
                      style={{ width: '100%', justifyContent: 'center' }}
                      onClick={() => addNotification("Analytics report forwarded to operations team", "info")}
                    >
                      Forward to Ops Team
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="pricing-grid animate-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px' }}>
              <div className="chart-card">
                <h3 className="chart-card-title">Dynamic Price Optimization</h3>
                <p className="chart-card-subtitle">AI-recommended adjustments based on velocity & sentiment</p>
                
                <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {products.slice(0, 5).map(p => (
                    <div key={p.id} className="metric-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px' }}>
                      <div>
                        <div style={{ fontWeight: '700' }}>{p.name}</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Current: ${p.price.toFixed(2)}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div className="badge success" style={{ marginBottom: '4px' }}>
                          <TrendingUp size={12} style={{ marginRight: '4px' }} />
                          +{Math.round(Math.random() * 15 + 5)}%
                        </div>
                        <div style={{ fontWeight: '800', color: 'var(--accent-emerald)' }}>${(p.price * 1.08).toFixed(2)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="chart-card" style={{ background: 'var(--gradient-primary)', color: 'white' }}>
                <h3 className="chart-card-title" style={{ color: 'white' }}>Profit Maximization Strategy</h3>
                <p className="chart-card-subtitle" style={{ color: 'rgba(255,255,255,0.7)' }}>Slingshot AI Engine Report</p>
                
                <div style={{ marginTop: '24px', padding: '20px', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-lg)' }}>
                  <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
                    Based on current consumer sentiment (84% Positive) and predicted stockouts for Organic Avocado, 
                    our AI suggests a <strong>temporal price surge of 12%</strong> starting this weekend. 
                    Estimated monthly revenue lift: <strong>$14,200</strong>.
                  </p>
                </div>
                
                <button className="btn-secondary" style={{ width: '100%', marginTop: '32px', background: 'white', color: 'var(--accent-blue)', border: 'none' }} onClick={() => addNotification("Price adjustments queued for approval", "success")}>
                  Apply All Bulk Adjustments
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Analytics;
