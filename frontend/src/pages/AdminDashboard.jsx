import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, CheckCircle, XCircle, Search, Clock, FileText, Cpu, AlertTriangle } from 'lucide-react';
import { getAdminLoans, approveLoan, rejectLoan } from '../services/api';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [aiVerified, setAiVerified] = useState({}); // Stores recommendations by loanId
  const [verifyingId, setVerifyingId] = useState(null);

  const fetchLoans = async () => {
    try {
      const data = await getAdminLoans();
      setLoans(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching admin loans:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  const handleAiVerify = (loan) => {
    setVerifyingId(loan.id);
    // Mocking AI analysis logic
    setTimeout(() => {
      let recommendation = "NEEDS REVIEW";
      let color = "amber";
      
      if (loan.creditScore > 750 && loan.monthlyIncome > (loan.amount / 12)) {
        recommendation = "HIGHLY RECOMMENDED";
        color = "green";
      } else if (loan.creditScore < 600 || loan.monthlyIncome < (loan.amount / 48)) {
        recommendation = "HIGH RISK";
        color = "rose";
      }

      setAiVerified(prev => ({ ...prev, [loan.id]: { recommendation, color } }));
      setVerifyingId(null);
    }, 1500);
  };

  const handleStatusChange = async (loanId, action) => {
    try {
      if (action === 'approve') {
        await approveLoan(loanId, user?.name || 'Admin');
      } else if (action === 'reject') {
        await rejectLoan(loanId, user?.name || 'Admin');
      }
      // Refresh list
      fetchLoans();
    } catch (error) {
      console.error(`Error ${action}ing loan:`, error);
      alert(`Failed to ${action} loan.`);
    }
  };

  const filteredLoans = loans.filter(loan => 
    loan.id.toString().includes(searchTerm) || 
    (loan.userId && loan.userId.toString().includes(searchTerm))
  );

  const stats = [
    { icon: <FileText size={22} />, value: loans.length, label: 'Total Applications', color: 'indigo' },
    { icon: <Clock size={22} />, value: loans.filter(l => l.loanStatus === 'PENDING').length, label: 'Pending Review', color: 'amber' },
    { icon: <CheckCircle size={22} />, value: loans.filter(l => l.loanStatus === 'APPROVED').length, label: 'Approved', color: 'green' },
    { icon: <XCircle size={22} />, value: loans.filter(l => l.loanStatus === 'REJECTED').length, label: 'Rejected', color: 'rose' },
  ];

  return (
    <div className="dashboard-container admin-dashboard">
      <div className="dashboard-header bg-gradient-admin">
        <div className="header-content">
          <Shield size={48} className="text-white mb-4" />
          <h1 className="text-white">Admin Control Panel</h1>
          <p className="text-white-80">Manage and review all loan applications across the system.</p>
        </div>
      </div>

      <div className="stats-grid mt-up">
        {stats.map((stat, i) => (
          <div className="stat-card" key={i}>
            <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-section">
        <div className="section-header-flex">
          <h2 className="section-title">All Loan Applications</h2>
          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search by Loan ID or User ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="loading-spinner"><div className="spinner"></div></div>
        ) : filteredLoans.length === 0 ? (
          <div className="empty-state">
            <FileText size={48} className="text-muted" />
            <p>No loan applications found.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Loan ID</th>
                  <th>User ID</th>
                  <th>Amount</th>
                  <th>Income</th>
                  <th>Credit Score</th>
                  <th>AI Analysis</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLoans.map(loan => (
                  <tr key={loan.id}>
                    <td>#{loan.id}</td>
                    <td>{loan.userId}</td>
                    <td>${loan.amount}</td>
                    <td>${loan.monthlyIncome}</td>
                    <td>{loan.creditScore}</td>
                    <td>
                      {aiVerified[loan.id] ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: aiVerified[loan.id].color === 'green' ? '#10b981' : aiVerified[loan.id].color === 'rose' ? '#ef4444' : '#f59e0b', fontWeight: '600', fontSize: '0.85rem' }}>
                          {aiVerified[loan.id].color === 'green' ? <CheckCircle size={14} /> : <AlertTriangle size={14} />}
                          {aiVerified[loan.id].recommendation}
                        </div>
                      ) : loan.loanStatus === 'PENDING' ? (
                        <button 
                          className="btn-secondary" 
                          style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem', display: 'flex', alignItems: 'center', gap: '0.3rem', width: 'auto' }}
                          onClick={() => handleAiVerify(loan)}
                          disabled={verifyingId === loan.id}
                        >
                          {verifyingId === loan.id ? <div className="spinner-xs" style={{ width: '12px', height: '12px' }}></div> : <Cpu size={14} />}
                          AI Verify
                        </button>
                      ) : (
                        <span className="text-muted">N/A</span>
                      )}
                    </td>
                    <td>
                      <span className={`status-badge status-${loan.loanStatus?.toLowerCase() || 'pending'}`}>
                        {loan.loanStatus || 'PENDING'}
                      </span>
                    </td>
                    <td>
                      {(!loan.loanStatus || loan.loanStatus === 'PENDING') ? (
                        <div className="action-buttons">
                          <button 
                            className="btn-icon btn-approve" 
                            title="Approve"
                            onClick={() => handleStatusChange(loan.id, 'approve')}
                          >
                            <CheckCircle size={18} /> Approve
                          </button>
                          <button 
                            className="btn-icon btn-reject" 
                            title="Reject"
                            onClick={() => handleStatusChange(loan.id, 'reject')}
                          >
                            <XCircle size={18} /> Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-muted text-sm">Processed</span>
                      )}
                    </td>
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
