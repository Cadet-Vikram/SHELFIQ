import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  AlertTriangle, 
  ArrowUpRight, 
  ArrowDownRight,
  TrendingDown
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';

const MetricCard = ({ title, value, change, isPositive, icon, color }) => (
  <div className={`metric-card ${color} animate-in`}>
    <div className="metric-card-header">
      <div className={`metric-card-icon ${color}`}>
        {icon}
      </div>
      <div className={`metric-card-change ${isPositive ? 'positive' : 'negative'}`}>
        {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}%
      </div>
    </div>
    <div className="metric-card-value">{value}</div>
    <div className="metric-card-label">{title}</div>
  </div>
);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/analytics/dashboard')
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(err => console.error("Error fetching dashboard data:", err));
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Analyzing retail streams...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="metrics-grid">
        <MetricCard 
          title="Total Revenue" 
          value={`$${data.total_revenue.toLocaleString()}`} 
          change={data.revenue_growth} 
          isPositive={data.revenue_growth > 0} 
          icon={<TrendingUp size={20} />} 
          color="blue"
        />
        <MetricCard 
          title="Total Units Sold" 
          value={data.total_units.toLocaleString()} 
          change="+8.2" 
          isPositive={true} 
          icon={<ShoppingBag size={20} />} 
          color="green"
        />
        <MetricCard 
          title="Active Customers" 
          value={data.total_customers.toLocaleString()} 
          change="+12.5" 
          isPositive={true} 
          icon={<Users size={20} />} 
          color="amber"
        />
        <MetricCard 
          title="Alerts" 
          value={data.active_alerts} 
          change="-2" 
          isPositive={true} 
          icon={<AlertTriangle size={20} />} 
          color="rose"
        />
      </div>

      <div className="charts-grid">
        <div className="chart-card animate-in-delay-1">
          <div className="chart-card-header">
            <div>
              <h3 className="chart-card-title">Daily Sales Performance</h3>
              <p className="chart-card-subtitle">Last 30 days revenue trends</p>
            </div>
          </div>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.daily_revenue}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-blue)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent-blue)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  stroke="var(--text-muted)" 
                  fontSize={10} 
                  tickFormatter={(str) => str.split('-').slice(1).join('/')}
                />
                <YAxis stroke="var(--text-muted)" fontSize={10} />
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-medium)', borderRadius: 'var(--radius-md)' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="var(--accent-blue)" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card animate-in-delay-2">
          <div className="chart-card-header">
            <div>
              <h3 className="chart-card-title">Revenue by Category</h3>
              <p className="chart-card-subtitle">Market share breakdown</p>
            </div>
          </div>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.category_breakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="revenue"
                >
                  {data.category_breakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={[
                      'var(--accent-blue)', 
                      'var(--accent-purple)', 
                      'var(--accent-emerald)', 
                      'var(--accent-amber)', 
                      'var(--accent-rose)',
                      'var(--accent-cyan)'
                    ][index % 6]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-medium)', borderRadius: 'var(--radius-md)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="data-table-container animate-in-delay-3">
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Top Performing Products</h3>
          <button className="btn-ghost btn-sm" onClick={() => navigate('/products')}>View Full List</button>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Revenue</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.top_products.map((product) => (
              <tr key={product.id}>
                <td style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{product.name}</td>
                <td>{product.category}</td>
                <td style={{ color: 'var(--accent-emerald)', fontWeight: '700' }}>${product.revenue.toLocaleString()}</td>
                <td>
                  <span className="badge success">Top Seller</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
