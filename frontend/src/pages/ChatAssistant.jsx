import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, User, Bot, ShoppingCart, Info, RotateCcw, X } from 'lucide-react';

const ChatAssistant = ({ addNotification }) => {
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: "Hello! I'm your ShelfIQ AI Shopping Assistant. I can help you find products, suggest meal pairings, or answer questions about our premium grocery selection. How can I assist you today?",
      suggested_products: []
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Fetch suggestions
    fetch('/api/chat/suggestions')
      .then(res => res.json())
      .then(data => setSuggestions(data.suggestions));
    
    // Fetch all products for quick lookup
    fetch('/api/inventory/')
      .then(res => res.json())
      .then(data => setAllProducts(data.products));
  }, []);

  const showProductDetails = (pName) => {
    const product = allProducts.find(p => p.name === pName || p.id === pName);
    if (product) {
      setSelectedProduct(product);
    } else {
      addNotification(`Details for ${pName} are currently unavailable`, 'info');
    }
  };

  const handleSend = async (text = input) => {
    if (!text.trim()) return;

    const userMessage = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          conversation_history: messages.map(m => ({ role: m.role, content: m.content }))
        })
      });

      const data = await response.json();
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.reply,
        suggested_products: data.suggested_products || []
      }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "I apologize, but I'm having trouble connecting to my knowledge base right now. Please try again in a moment.",
        suggested_products: []
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="chat-assistant-page">
      <div className="chat-container">
        <div className="chat-header">
          <div className="chat-avatar">
            <Bot size={24} color="var(--text-inverse)" />
          </div>
          <div className="chat-header-info">
            <h3>ShelfIQ Concierge</h3>
            <p>Powered by Slingshot Engine • Online</p>
          </div>
          <button className="btn-ghost" style={{ marginLeft: 'auto' }} onClick={() => setMessages([messages[0]])}>
            <RotateCcw size={18} />
          </button>
        </div>

        <div className="chat-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`chat-message ${msg.role}`}>
              {msg.content}
              {msg.suggested_products && msg.suggested_products.length > 0 && (
                <div className="chat-products">
                  {msg.suggested_products.map((p, pIdx) => (
                    <div 
                      key={pIdx} 
                      className="chat-product-chip" 
                      style={{ cursor: 'pointer' }}
                      onClick={() => showProductDetails(p.name || p.id)}
                    >
                      <ShoppingCart size={12} style={{ marginRight: '6px' }} />
                      {p.name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="chat-message assistant" style={{ display: 'flex', gap: '4px', padding: '10px 18px' }}>
              <div className="sidebar-ai-dot" style={{ animationDelay: '0s' }}></div>
              <div className="sidebar-ai-dot" style={{ animationDelay: '0.2s' }}></div>
              <div className="sidebar-ai-dot" style={{ animationDelay: '0.4s' }}></div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-suggestions">
          {suggestions.map((suggestion, idx) => (
            <div 
              key={idx} 
              className="chat-suggestion-chip"
              onClick={() => handleSend(suggestion)}
            >
              {suggestion}
            </div>
          ))}
        </div>

        <div className="chat-input-area">
          <input 
            type="text" 
            className="chat-input" 
            placeholder="Ask a question about products, pairings, or stock..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            className="chat-send-btn" 
            onClick={() => handleSend()}
            disabled={!input.trim() || isTyping}
          >
            <Send size={20} />
          </button>
        </div>
      </div>

      <div style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        <div className="chart-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(56, 189, 248, 0.1)', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Sparkles size={20} />
            </div>
            <h4 style={{ fontWeight: '700' }}>AI Assistant Capabilities</h4>
          </div>
          <ul style={{ paddingLeft: '20px', fontSize: '14px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li>Natural language product search across catalog</li>
            <li>Personalized recommendations based on customer segments</li>
            <li>Real-time stock level and pricing information</li>
            <li>Gourmet meal pairings and ingredient alternatives</li>
            <li>Automated FAQ handling (returns, hours, promotions)</li>
          </ul>
        </div>
        <div className="chart-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(52, 211, 153, 0.1)', color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Info size={20} />
            </div>
            <h4 style={{ fontWeight: '700' }}>Proactive Assistance</h4>
          </div>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            ShelfIQ's assistant doesn't just wait for questions. It analyzes the user's current session to offer timely deals, notify about low stock on frequently purchased items, and suggest replenishment orders automatically.
          </p>
        </div>
      </div>

      {/* Product Quick View Modal */}
      {selectedProduct && (
        <div 
          className="modal-overlay animate-in"
          style={{ 
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', 
            background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
          }}
          onClick={() => setSelectedProduct(null)}
        >
          <div 
            className="chart-card" 
            style={{ width: '420px', padding: '32px', border: '1px solid var(--border-subtle)', position: 'relative' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              onClick={() => setSelectedProduct(null)}
            >
              <X size={20} />
            </button>
            <div style={{ textAlign: 'center', fontSize: '64px', marginBottom: '24px' }}>
              {selectedProduct.category === 'Fresh Produce' ? '🥑' : '📦'}
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px', textAlign: 'center' }}>{selectedProduct.name}</h2>
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '32px', fontSize: '14px' }}>{selectedProduct.description}</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
              <div className="metric-card" style={{ padding: '16px', textAlign: 'center', background: 'var(--bg-elevated)' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>Price</div>
                <div style={{ fontSize: '20px', fontWeight: '800', color: 'var(--accent-emerald)' }}>${selectedProduct.price.toFixed(2)}</div>
              </div>
              <div className="metric-card" style={{ padding: '16px', textAlign: 'center', background: 'var(--bg-elevated)' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>Availability</div>
                <div style={{ fontSize: '20px', fontWeight: '800', color: selectedProduct.stock < 15 ? 'var(--accent-rose)' : 'var(--text-primary)' }}>{selectedProduct.stock} units</div>
              </div>
            </div>

            <div className="badge" style={{ width: '100%', justifyContent: 'center', marginBottom: '24px', padding: '12px' }}>
               Category: {selectedProduct.category}
            </div>

            <button 
              className="btn-primary" 
              style={{ width: '100%', justifyContent: 'center', height: '48px' }}
              onClick={() => {
                addNotification(`Added ${selectedProduct.name} to shipment order`, 'success');
                setSelectedProduct(null);
              }}
            >
              <ShoppingCart size={18} style={{ marginRight: '8px' }} />
              Add to Active Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatAssistant;
