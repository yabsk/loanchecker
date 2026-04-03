import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FileText, CheckCircle, Clock, XCircle, FilePlus, Search } from 'lucide-react';
import { getUserLoans } from '../services/api';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar', multiplier: 1 },
    { code: 'EUR', symbol: '€', name: 'Euro', multiplier: 1 },
    { code: 'GBP', symbol: '£', name: 'British Pound', multiplier: 1 },
    { code: 'INR', symbol: '₹', name: 'Indian Rupee', multiplier: 80 },
    { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', multiplier: 1.5 },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', multiplier: 1.3 },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen', multiplier: 150 }
  ];

  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const currentCurrency = currencies.find(c => c.code === selectedCurrency) || currencies[0];

  // EMI Calculator State
  const [emiPrincipal, setEmiPrincipal] = useState(5000);
  const [emiRate, setEmiRate] = useState(5);
  const [emiTenure, setEmiTenure] = useState(12);

  const handleCurrencyChange = (e) => {
    const newCode = e.target.value;
    const newCur = currencies.find(c => c.code === newCode);
    setSelectedCurrency(newCode);
    setEmiPrincipal(Math.round(emiPrincipal / currentCurrency.multiplier * newCur.multiplier));
  };

  useEffect(() => {
    const fetchLoans = async () => {
      if (!user?.email) return;
      try {
        const userId = user.id || 1; 
        const data = await getUserLoans(userId);
        setLoans(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching loans:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLoans();
  }, [user]);

  const stats = [
    { icon: <FileText size={22} />, value: loans.length, label: 'Total Applications', color: 'indigo' },
    { icon: <CheckCircle size={22} />, value: loans.filter(l => l.loanStatus === 'APPROVED').length, label: 'Approved', color: 'green' },
    { icon: <Clock size={22} />, value: loans.filter(l => l.loanStatus === 'PENDING').length, label: 'Pending Review', color: 'amber' },
    { icon: <XCircle size={22} />, value: loans.filter(l => l.loanStatus === 'REJECTED').length, label: 'Rejected', color: 'rose' },
  ];

  const formatName = (name) => {
    if (!name) return 'Test User';
    const cleanName = name.toLowerCase().replace(/\s+/g, '');
    if (cleanName === 'testuser' || cleanName === 'testuesr') return 'Test User';
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  const calculateEMI = () => {
    const p = parseFloat(emiPrincipal);
    const r = parseFloat(emiRate) / 12 / 100;
    const n = parseInt(emiTenure, 10);
    
    if (!p || !r || !n) return 0;
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return emi ? emi.toFixed(2) : 0;
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, <span>{formatName(user?.name || user?.email?.split('@')[0])}</span> 👋</h1>
        <p>Here's an overview of your loan applications.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div className="stat-card" key={i}>
            <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-actions">
        <Link to="/apply" className="action-card">
          <div className="action-icon text-primary"><FilePlus size={24} /></div>
          <div className="action-content">
            <h3>New Loan Application</h3>
            <p>Submit a new loan application for review.</p>
          </div>
        </Link>
        <Link to="/eligibility" className="action-card">
          <div className="action-icon text-secondary"><Search size={24} /></div>
          <div className="action-content">
            <h3>Smart Eligibility Check</h3>
            <p>Know your chances with our predictive data model before applying.</p>
          </div>
        </Link>
      </div>

      {/* Two-Column Features Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
        
        {/* Insights Card */}
        <div className="p-6 glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--secondary)', height: '100%' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }} className="text-secondary">
            📈 Financial Market Insights
          </h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
            Based on our latest analysis of macro-economic indicators, current approval rates for <strong>Personal Loans</strong> are up by 14% this month. If your credit score is above 700, our system predicts a <strong>92% probability</strong> of instant approval for smaller loans under $10,000. Ensure your documents are ready!
          </p>
        </div>

        {/* EMI Calculator Card */}
        <div className="p-6 glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--primary)', height: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }} className="text-primary">
              🧮 Quick EMI Calculator
            </h3>
            <select 
              value={selectedCurrency} 
              onChange={handleCurrencyChange}
              style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', padding: '0.3rem 0.5rem', borderRadius: '4px', outline: 'none', cursor: 'pointer', fontSize: '0.85rem' }}
            >
              {currencies.map(c => <option key={c.code} value={c.code} style={{color: 'black'}}>{c.code}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Amount: <strong className="text-white">{currentCurrency.symbol}{emiPrincipal}</strong></label>
              <input type="range" min={1000 * currentCurrency.multiplier} max={50000 * currentCurrency.multiplier} step={500 * currentCurrency.multiplier} value={emiPrincipal} onChange={e => setEmiPrincipal(e.target.value)} style={{ width: '55%', accentColor: 'var(--primary)', cursor: 'pointer' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Interest: <strong className="text-white">{emiRate}% p.a</strong></label>
              <input type="range" min="1" max="25" step="0.5" value={emiRate} onChange={e => setEmiRate(e.target.value)} style={{ width: '55%', accentColor: 'var(--primary)', cursor: 'pointer' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Tenure: <strong className="text-white">{emiTenure} Months</strong></label>
              <input type="range" min="6" max="60" step="6" value={emiTenure} onChange={e => setEmiTenure(e.target.value)} style={{ width: '55%', accentColor: 'var(--primary)', cursor: 'pointer' }} />
            </div>
            <div style={{ marginTop: '0.5rem', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
              <span style={{ color: 'var(--text-muted)', fontWeight: '500' }}>Estimated EMI:</span>
              <span style={{ fontSize: '1.5rem', fontWeight: '700' }} className="text-primary">{currentCurrency.symbol}{calculateEMI()} <span style={{fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 'normal'}}>/mo</span></span>
            </div>
          </div>
        </div>

      </div>

      <div className="loans-list-section">
        <h2 className="section-title">Your Loan Applications</h2>
        {loading ? (
          <div className="loading-spinner"><div className="spinner"></div></div>
        ) : loans.length === 0 ? (
          <div className="empty-state">
            <FileText size={48} className="text-muted" />
            <p>You haven't applied for any loans yet.</p>
            <Link to="/apply" className="btn-primary">Apply Now</Link>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Amount</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {loans.map(loan => (
                  <tr key={loan.id}>
                    <td>#{loan.id}</td>
                    <td>${loan.amount}</td>
                    <td>{loan.loanType || 'Personal'}</td>
                    <td>
                      <span className={`status-badge status-${loan.loanStatus?.toLowerCase() || 'pending'}`}>
                        {loan.loanStatus || 'PENDING'}
                      </span>
                    </td>
                    <td>{new Date().toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
