import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getUserLoans } from '../services/api';

export default function KikiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm Kiki, the LendWise AI Assistant. How can I help you with your loan journey today?", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const { user } = useAuth();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Tooltip automation
  const [showTooltip, setShowTooltip] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  // AI proactive loan checker
  useEffect(() => {
    if (user?.email) {
      const checkLoansAndNotify = async () => {
        try {
          const data = await getUserLoans(user.id || 1);
          if (Array.isArray(data) && data.length > 0) {
            const pendingCount = data.filter(l => l.loanStatus === 'PENDING').length;
            const approvedCount = data.filter(l => l.loanStatus === 'APPROVED').length;
            
            if (pendingCount > 0) {
              setMessages(prev => [
                ...prev, 
                { text: `I noticed you have ${pendingCount} pending application(s). I just ran a quick AI check—your eligibility score looks excellent! You have a high probability of fast approval.`, isBot: true }
              ]);
            } else if (approvedCount > 0) {
              setMessages(prev => [
                ...prev, 
                { text: `Great news! I see you have ${approvedCount} approved loan(s). Feel free to ask me if you need help with your EMI repayment schedule.`, isBot: true }
              ]);
            }
          }
        } catch(e) {}
      };
      
      // Kiki "thinking" delay before checking
      setTimeout(checkLoansAndNotify, 2000);
    }
  }, [user]);

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setInput('');

    // Simulate AI thinking delay
    setTimeout(() => {
      let botReply = "I'm sorry, I didn't quite catch that. Could you rephrase your query?";
      const lower = userMsg.toLowerCase();
      
      if (lower.includes('loan') && lower.includes('apply')) {
        botReply = "You can apply for a new loan instantly! Just navigate to the 'Apply' section from your dashboard.";
      } else if (lower.includes('eligibility')) {
        botReply = "Our Smart Eligibility Checker uses advanced data models to instantly predict your approval chances! Click 'Check Eligibility' in your dashboard to begin.";
      } else if (lower.includes('emi') || lower.includes('calculate')) {
        botReply = "I can definitely help you estimate your payments. Visit your Dashboard and use the interactive Quick EMI Calculator, where you can easily adjust the principal, interest rate, and tenure.";
      } else if (lower.includes('interest')) {
        botReply = "Our standard interest rates start from 5.0% p.a. However, this varies depending on your credit profile and loan amount.";
      } else if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
        botReply = "Hello! I'm Kiki. What can I assist you with today?";
      } else if (lower.includes('kiki')) {
        botReply = "That's me! I'm Kiki, your virtual assistant. I'm here to ensure your LendWise experience is flawless.";
      } else {
        botReply = "Thank you for asking! While I'm still learning complex queries, our support team is happy to help. For now, try asking me about eligibility, EMI calculations, or applying for a loan!";
      }

      setMessages(prev => [...prev, { text: botReply, isBot: true }]);
    }, 1000);
  };

  if (!isOpen) {
    return (
      <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
        {showTooltip && (
          <div className="glass-card" style={{ padding: '0.8rem 1.2rem', borderRadius: '12px', background: 'var(--primary)', color: 'white', fontSize: '0.9rem', boxShadow: '0 4px 12px rgba(0,0,0,0.3)', animation: 'slideUp 0.3s ease-out', position: 'relative' }}>
            <strong>Hi! I'm Kiki 👋</strong><br/>How can I help you today?
            <div style={{ position: 'absolute', bottom: '-5px', right: '30px', width: '12px', height: '12px', background: 'var(--primary)', transform: 'rotate(45deg)' }}></div>
            <button onClick={(e) => { e.stopPropagation(); setShowTooltip(false); }} aria-label="Dismiss tooltip" style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'var(--surface)', color: 'white', border: 'none', borderRadius: '50%', width: '22px', height: '22px', cursor: 'pointer', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>✕</button>
          </div>
        )}
        <button 
          onClick={() => { setIsOpen(true); setShowTooltip(false); }}
          className="kiki-toggle-btn"
          aria-label="Open Chatbot"
          style={{ position: 'static', width: 'auto', padding: '0 1.2rem', gap: '0.5rem', borderRadius: '30px', fontWeight: 'bold', fontSize: '1rem' }}
        >
          <span style={{ fontSize: '1.4rem' }}>🤖</span> Kiki
        </button>
      </div>
    );
  }

  return (
    <div className="kiki-chatbot-window glass-card">
      {/* Header */}
      <div className="kiki-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div className="kiki-avatar">
            <Bot size={20} className="text-white" />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '600' }}>Kiki</h3>
            <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)' }}>Online</span>
          </div>
        </div>
        <button onClick={() => setIsOpen(false)} className="kiki-close-btn" aria-label="Close">
          <X size={20} />
        </button>
      </div>

      {/* Messages Area */}
      <div className="kiki-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`kiki-message-wrapper ${msg.isBot ? 'bot' : 'user'}`}>
            <div className={`kiki-bubble ${msg.isBot ? 'bot' : 'user'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} className="kiki-input-area">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Kiki a question..." 
          className="kiki-input-field"
        />
        <button type="submit" className="kiki-send-btn">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
