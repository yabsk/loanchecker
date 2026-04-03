import { Link } from 'react-router-dom';
import { Shield, FastForward, CheckCircle, DollarSign } from 'lucide-react';

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', color: '#34d399', padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1.5rem' }}>
            <Shield size={14} /> Bank-Level 256-bit Security & Protection
          </div>
          <h1>LendWise: Smart, Fast, Reliable Loan Approvals</h1>
          <p>Get the funds you need with LendWise's advanced automated validation system. Pre-check your eligibility securely in seconds.</p>
          <div className="hero-actions">
            <Link to="/register" className="btn-primary btn-lg">Get Started Securely</Link>
            <Link to="/eligibility" className="btn-secondary btn-lg">Smart Eligibility Check</Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="glass-card decorative-card" style={{ border: '1px solid rgba(16, 185, 129, 0.3)' }}>
            <div className="card-header">
              <Shield className="text-success" size={40} />
              <h3>100% Protected</h3>
            </div>
            <p>Your financial data is encrypted and protected with our enterprise-grade security protocols. We never share your data.</p>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="feature-card">
          <FastForward size={36} className="text-secondary" />
          <h3>Instant Validation</h3>
          <p>Our AI-driven engine validates your application instantly without long waits.</p>
        </div>
        <div className="feature-card">
          <CheckCircle size={36} className="text-success" />
          <h3>High Approval Rate</h3>
          <p>Check your eligibility beforehand and improve your chances of approval.</p>
        </div>
        <div className="feature-card">
          <DollarSign size={36} className="text-primary" />
          <h3>Flexible Amounts</h3>
          <p>Whether you need a small personal loan or a large business loan, we've got you covered.</p>
        </div>
      </section>
    </div>
  );
}
