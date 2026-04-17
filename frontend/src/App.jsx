import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ClipboardList, 
  BarChart3, 
  MessageSquare, 
  Search, 
  Bell, 
  User, 
  Menu, 
  X,
  Sparkles,
  TrendingUp,
  Mic,
  MicOff
} from 'lucide-react';

import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Inventory from './pages/Inventory';
import Analytics from './pages/Analytics';
import ChatAssistant from './pages/ChatAssistant';

const Sidebar = ({ isOpen, toggleSidebar, cartCount }) => {
  const navItems = [
    { path: '/', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { path: '/products', icon: <Package size={20} />, label: 'Products' },
    { path: '/inventory', icon: <ClipboardList size={20} />, label: 'Inventory', badge: '3' },
    { path: '/analytics', icon: <BarChart3 size={20} />, label: 'Analytics' },
    { path: '/pricing', icon: <TrendingUp size={20} />, label: 'AI Pricing' },
    { path: '/assistant', icon: <MessageSquare size={20} />, label: 'AI Assistant' },
  ];

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={toggleSidebar}></div>
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="sidebar-logo-icon">🧠</div>
            <div>
              <div className="sidebar-logo-text">ShelfIQ</div>
              <div className="sidebar-logo-sub">Retail Intelligence</div>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Main Menu</div>
          {navItems.map((item) => (
            <NavLink 
              key={item.path} 
              to={item.path} 
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={() => window.innerWidth < 1024 && toggleSidebar()}
            >
              <span className="sidebar-link-icon">{item.icon}</span>
              <span>{item.label}</span>
              {item.badge && <span className="sidebar-badge">{item.badge}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-ai-badge">
            <div className="sidebar-ai-dot"></div>
            <span>ShelfIQ Slingshot Engine Active</span>
            <Sparkles size={14} style={{ marginLeft: 'auto' }} />
          </div>
        </div>
      </aside>
    </>
  );
};

const Header = ({ toggleSidebar, cartCount }) => {
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const location = useLocation();
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Overview Dashboard';
    if (path === '/products') return 'Product Catalog';
    if (path === '/inventory') return 'Inventory Management';
    if (path === '/analytics') return 'AI Insights & Analytics';
    if (path === '/assistant') return 'AI Shopping Assistant';
    return 'ShelfIQ';
  };

  return (
    <header className="page-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <button className="sidebar-toggle" onClick={toggleSidebar}>
        <Menu size={24} />
      </button>
      <div>
        <h1>{getPageTitle()}</h1>
        <p>Real-time data and AI-powered retail insights</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ position: 'relative' }}>
          <Search size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            className="input" 
            placeholder={isVoiceActive ? "Listening for command..." : "Search intelligence..."}
            style={{ paddingLeft: '40px', width: '240px', borderRadius: 'var(--radius-full)', height: '40px', border: isVoiceActive ? '1px solid var(--accent-blue)' : '1px solid var(--border-subtle)' }}
          />
        </div>

        <button 
          className={`btn-secondary ${isVoiceActive ? 'pulse-blue' : ''}`} 
          style={{ width: '40px', height: '40px', padding: 0, borderRadius: 'var(--radius-full)', justifyContent: 'center', transition: 'all 0.3s ease' }}
          onClick={() => setIsVoiceActive(!isVoiceActive)}
        >
          {isVoiceActive ? <Mic size={20} color="var(--accent-blue)" /> : <MicOff size={20} />}
        </button>

        <button className="btn-secondary" style={{ width: '40px', height: '40px', padding: 0, borderRadius: 'var(--radius-full)', justifyContent: 'center', position: 'relative' }}>
          <Bell size={20} />
          {cartCount > 0 && <span className="sidebar-badge" style={{ position: 'absolute', top: '-5px', right: '-5px', margin: 0 }}>{cartCount}</span>}
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-card)', padding: '4px 14px 4px 4px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-subtle)' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: 'var(--radius-full)', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '12px' }}>JD</div>
          <span style={{ fontSize: '13px', fontWeight: '600' }}>John Doe</span>
        </div>
      </div>
    </header>
  );
};

const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const addNotification = (message, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
    addNotification(`Added ${product.name} to cart`, 'success');
  };

  const generatePO = (productName) => {
    addNotification(`Purchase Order for ${productName} sent to supplier`, 'info');
  };

  return (
    <Router>
      <div className="app-layout">
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} cartCount={cart.length} />
        <main className="main-content">
          <Header toggleSidebar={toggleSidebar} cartCount={cart.length} />
          
          <div className="notification-container" style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {notifications.map(n => (
              <div key={n.id} className={`badge ${n.type}`} style={{ padding: '12px 20px', boxShadow: 'var(--shadow-lg)', animation: 'messageIn 0.3s ease-out' }}>
                <Sparkles size={16} style={{ marginRight: '8px' }} />
                {n.message}
              </div>
            ))}
          </div>

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Products addToCart={addToCart} />} />
            <Route path="/inventory" element={<Inventory generatePO={generatePO} />} />
            <Route path="/analytics" element={<Analytics addNotification={addNotification} />} />
            <Route path="/pricing" element={<Analytics addNotification={addNotification} initialTab="pricing" />} />
            <Route path="/assistant" element={<ChatAssistant addNotification={addNotification} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
