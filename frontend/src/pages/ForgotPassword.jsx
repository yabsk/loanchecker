import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';
import { forgotPassword } from '../services/api';

export default function ForgotPassword() {
  const [identifier, setIdentifier] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identifier) {
      setError('Please enter your email or mobile number.');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const response = await forgotPassword(identifier);
      setMessage(response);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo">
              <Shield size={28} className="text-primary" />
            </div>
            <h1>Reset Password</h1>
            <p>Enter your email or mobile number to receive a recovery link.</p>
          </div>

          {error && (
            <div className="alert alert-error">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          {message && (
            <div className="alert alert-success">
              <CheckCircle size={16} />
              <span>{message}</span>
            </div>
          )}

          {!message ? (
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label htmlFor="identifier">Email / Mobile Number</label>
                <div className="input-wrapper">
                  <Mail size={18} className="input-icon" />
                  <input
                    id="identifier"
                    type="text"
                    placeholder="Enter email or +1234567890"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary w-full" disabled={loading}>
                {loading && <span className="spinner" />}
                {loading ? 'Sending link...' : 'Send Recovery Link'}
              </button>
            </form>
          ) : (
            <Link to="/login" className="btn-primary w-full text-center" style={{ display: 'block', marginTop: '1rem' }}>
              Back to Login
            </Link>
          )}

          <div className="auth-footer">
            <Link to="/login" className="text-muted" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <ArrowLeft size={14} /> Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
