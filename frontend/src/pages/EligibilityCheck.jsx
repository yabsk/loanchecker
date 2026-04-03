import { useState, useEffect } from 'react';
import { Search, CreditCard, AlertCircle, CheckCircle, XCircle, Globe, Building } from 'lucide-react';
import { checkEligibility } from '../services/api';

const regionalBanks = {
  USD: ['Chase Bank', 'Bank of America', 'Wells Fargo', 'Citibank'],
  EUR: ['Deutsche Bank', 'BNP Paribas', 'Santander', 'ING'],
  GBP: ['HSBC', 'Barclays', 'Lloyds Bank', 'NatWest'],
  INR: ['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank'],
  AUD: ['Commonwealth Bank', 'Westpac', 'ANZ', 'NAB'],
  CAD: ['Royal Bank of Canada', 'TD Bank', 'Scotiabank', 'BMO'],
  JPY: ['Mitsubishi UFJ', 'Sumitomo Mitsui', 'Mizuho', 'Japan Post Bank']
};

export default function EligibilityCheck() {
  const [form, setForm] = useState({
    currency: 'USD',
    bank: regionalBanks['USD'][0],
    amount: '',
    monthlyIncome: '',
    creditScore: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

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
    setResult(null);
  };

  const handleCheck = async (e) => {
    e.preventDefault();

    if (!form.amount || !form.monthlyIncome || !form.creditScore) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const payload = {
        currency: form.currency,
        bank: form.bank,
        requestedAmount: parseFloat(form.amount),
        monthlyIncome: parseFloat(form.monthlyIncome),
        creditScore: parseInt(form.creditScore, 10),
      };

      const res = await checkEligibility(payload);
      setResult(res); 
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        'Failed to check eligibility. Please try again.'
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
            <Search size={32} className="text-secondary" />
          </div>
          <h2>Check Eligibility</h2>
          <p>Find out if you qualify for a loan from your chosen regional bank.</p>
        </div>

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {result && (
          <div className={`alert ${result.eligible ? 'alert-success' : 'alert-error'} result-alert`}>
            {result.eligible ? <CheckCircle size={24} /> : <XCircle size={24} />}
            <div className="result-content">
              <h3>{result.eligible ? `You are Eligible at ${form.bank}!` : 'Not Eligible'}</h3>
              <p>{result.message || (result.eligible ? 'You meet our minimum requirements.' : 'Unfortunately, you do not meet our criteria at this time.')}</p>
              {result.eligible && result.maxEligibleAmount && (
                <p className="max-amount">Maximum eligible amount: <strong>{currencySymbols[form.currency]}{result.maxEligibleAmount}</strong></p>
              )}
            </div>
          </div>
        )}

        <form onSubmit={handleCheck} className="standard-form">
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
              <label htmlFor="amount">Requested Amount</label>
              <div className="input-wrapper">
                <span className="input-icon" style={{fontWeight: 'bold'}}>{currencySymbols[form.currency]}</span>
                <input
                  id="amount"
                  type="number"
                  name="amount"
                  placeholder="5000"
                  value={form.amount}
                  onChange={handleChange}
                />
              </div>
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
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="creditScore">Estimated Credit Score</label>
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
            <small className="form-hint">This won't affect your credit score.</small>
          </div>

          <div className="form-actions mt-6">
            <button type="submit" className="btn-secondary w-full" disabled={loading}>
              {loading && <span className="spinner" />}
              {loading ? 'Checking...' : 'Check My Eligibility'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
