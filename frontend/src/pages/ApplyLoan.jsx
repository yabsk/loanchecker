import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FilePlus, Briefcase, CreditCard, AlertCircle, CheckCircle, Globe, Building } from 'lucide-react';
import { applyLoan } from '../services/api';

const regionalBanks = {
  USD: ['Chase Bank', 'Bank of America', 'Wells Fargo', 'Citibank'],
  EUR: ['Deutsche Bank', 'BNP Paribas', 'Santander', 'ING'],
  GBP: ['HSBC', 'Barclays', 'Lloyds Bank', 'NatWest'],
  INR: ['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank'],
  AUD: ['Commonwealth Bank', 'Westpac', 'ANZ', 'NAB'],
  CAD: ['Royal Bank of Canada', 'TD Bank', 'Scotiabank', 'BMO'],
  JPY: ['Mitsubishi UFJ', 'Sumitomo Mitsui', 'Mizuho', 'Japan Post Bank']
};

export default function ApplyLoan() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    currency: 'USD',
    bank: regionalBanks['USD'][0],
    amount: '',
    loanType: 'PERSONAL',
    monthlyIncome: '',
    creditScore: '',
    employmentStatus: 'EMPLOYED'
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Update default bank when currency changes
  useEffect(() => {
    setForm(prev => ({
      ...prev,
      bank: regionalBanks[prev.currency][0]
    }));
  }, [form.currency]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.amount || !form.monthlyIncome || !form.creditScore) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const userId = user?.id || 1;
      
      const payload = {
        userId,
        currency: form.currency,
        bank: form.bank,
        amount: parseFloat(form.amount),
        loanType: form.loanType,
        monthlyIncome: parseFloat(form.monthlyIncome),
        creditScore: parseInt(form.creditScore, 10),
        employmentStatus: form.employmentStatus,
        loanStatus: 'PENDING'
      };

      await applyLoan(payload);
      setSuccess('Loan application submitted successfully! Redirecting to dashboard...');
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        'Failed to submit loan application. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const currencySymbols = {
    USD: '$', EUR: '€', GBP: '£', INR: '₹', AUD: 'A$', CAD: 'C$', JPY: '¥'
  };

  return (
    <div className="page-container">
      <div className="form-card" style={{ maxWidth: '800px' }}>
        <div className="form-header">
          <div className="form-icon">
            <FilePlus size={32} className="text-primary" />
          </div>
          <h2>Apply for a Loan</h2>
          <p>Fill out the details below to submit your application to your region's bank.</p>
        </div>

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="alert alert-success">
            <CheckCircle size={16} />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="standard-form">
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="currency">Country / Region</label>
              <div className="input-wrapper">
                <Globe size={18} className="input-icon" />
                <select id="currency" name="currency" value={form.currency} onChange={handleChange}>
                  <option value="USD">United States (USD)</option>
                  <option value="EUR">Europe (EUR)</option>
                  <option value="GBP">United Kingdom (GBP)</option>
                  <option value="INR">India (INR)</option>
                  <option value="AUD">Australia (AUD)</option>
                  <option value="CAD">Canada (CAD)</option>
                  <option value="JPY">Japan (JPY)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="bank">Select Bank</label>
              <div className="input-wrapper">
                <Building size={18} className="input-icon" />
                <select id="bank" name="bank" value={form.bank} onChange={handleChange} className="standard-select">
                  {regionalBanks[form.currency].map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="amount">Loan Amount</label>
              <div className="input-wrapper">
                <span className="input-icon" style={{fontWeight: 'bold'}}>{currencySymbols[form.currency]}</span>
                <input
                  id="amount"
                  type="number"
                  name="amount"
                  placeholder="5000"
                  value={form.amount}
                  onChange={handleChange}
                  min="100"
                  step="100"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="loanType">Loan Type</label>
              <div className="input-wrapper">
                <Briefcase size={18} className="input-icon" />
                <select id="loanType" name="loanType" value={form.loanType} onChange={handleChange}>
                  <option value="PERSONAL">Personal</option>
                  <option value="BUSINESS">Business</option>
                  <option value="EDUCATION">Education</option>
                  <option value="HOME">Home</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="employmentStatus">Employment</label>
              <select id="employmentStatus" name="employmentStatus" value={form.employmentStatus} onChange={handleChange} className="standard-select">
                <option value="EMPLOYED">Employed</option>
                <option value="SELF_EMPLOYED">Self-Employed</option>
                <option value="UNEMPLOYED">Unemployed</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="monthlyIncome">Monthly Income</label>
              <div className="input-wrapper">
                <span className="input-icon" style={{fontWeight: 'bold'}}>{currencySymbols[form.currency]}</span>
                <input
                  id="monthlyIncome"
                  type="number"
                  name="monthlyIncome"
                  placeholder="3000"
                  value={form.monthlyIncome}
                  onChange={handleChange}
                  min="0"
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="creditScore">Credit Score</label>
            <div className="input-wrapper">
              <CreditCard size={18} className="input-icon" />
              <input
                id="creditScore"
                type="number"
                name="creditScore"
                placeholder="700"
                value={form.creditScore}
                onChange={handleChange}
                min="300"
                max="850"
              />
            </div>
          </div>

          <div className="form-actions mt-6">
            <button type="button" className="btn-secondary" onClick={() => navigate('/dashboard')}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading && <span className="spinner" />}
              {loading ? 'Submitting...' : 'Submit Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
