import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, Home as HomeIcon, LayoutDashboard, LogOut, FileText, CheckCircle, Settings, Globe } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdmin = user && user.email === 'admin@lendwise.com';

  const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
  };

  const currentLangCookie = getCookie('googtrans');
  const initialLang = (currentLangCookie && currentLangCookie.split('/').length > 2) 
    ? currentLangCookie.split('/')[2] 
    : 'en';
    
  const [selectedLang, setSelectedLang] = useState(initialLang);

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setSelectedLang(lang);
    
    // Setting googtrans cookie directly triggers Google Translate to reload in that language
    if (lang === 'en') {
      document.cookie = `googtrans=/en/en; path=/; domain=${window.location.hostname}`;
      document.cookie = `googtrans=/en/en; path=/;`;
    } else {
      document.cookie = `googtrans=/en/${lang}; path=/; domain=${window.location.hostname}`;
      document.cookie = `googtrans=/en/${lang}; path=/;`;
    }
    
    // Reload to apply translation across the entire app
    window.location.reload();
  };

  const languages = [
    { code: "en", name: "English" },
    { code: "af", name: "Afrikaans" },
    { code: "sq", name: "Albanian" },
    { code: "ar", name: "Arabic" },
    { code: "bn", name: "Bengali" },
    { code: "bg", name: "Bulgarian" },
    { code: "zh-CN", name: "Chinese (Simp)" },
    { code: "zh-TW", name: "Chinese (Trad)" },
    { code: "hr", name: "Croatian" },
    { code: "cs", name: "Czech" },
    { code: "da", name: "Danish" },
    { code: "nl", name: "Dutch" },
    { code: "tl", name: "Filipino" },
    { code: "fi", name: "Finnish" },
    { code: "fr", name: "French" },
    { code: "de", name: "German" },
    { code: "el", name: "Greek" },
    { code: "gu", name: "Gujarati" },
    { code: "iw", name: "Hebrew" },
    { code: "hi", name: "Hindi" },
    { code: "hu", name: "Hungarian" },
    { code: "id", name: "Indonesian" },
    { code: "it", name: "Italian" },
    { code: "ja", name: "Japanese" },
    { code: "kn", name: "Kannada" },
    { code: "ko", name: "Korean" },
    { code: "ms", name: "Malay" },
    { code: "ml", name: "Malayalam" },
    { code: "mr", name: "Marathi" },
    { code: "ne", name: "Nepali" },
    { code: "no", name: "Norwegian" },
    { code: "fa", name: "Persian" },
    { code: "pl", name: "Polish" },
    { code: "pt", name: "Portuguese" },
    { code: "pa", name: "Punjabi" },
    { code: "ro", name: "Romanian" },
    { code: "ru", name: "Russian" },
    { code: "es", name: "Spanish" },
    { code: "sw", name: "Swahili" },
    { code: "sv", name: "Swedish" },
    { code: "ta", name: "Tamil" },
    { code: "te", name: "Telugu" },
    { code: "th", name: "Thai" },
    { code: "tr", name: "Turkish" },
    { code: "uk", name: "Ukrainian" },
    { code: "ur", name: "Urdu" },
    { code: "vi", name: "Vietnamese" }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="navbar-logo">
          <Shield size={24} className="text-primary" />
          <span>LendWise</span>
        </Link>
      </div>

      <div className="navbar-links">
        {/* Custom Proxy Language Selector */}
        <div className="language-selector" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
          <Globe size={18} />
          <select 
            className="notranslate"
            value={selectedLang}
            onChange={handleLanguageChange}
            style={{ 
              background: 'transparent', 
              color: 'inherit', 
              border: 'none', 
              outline: 'none', 
              cursor: 'pointer', 
              fontSize: '0.95rem',
              fontWeight: '500'
            }}
          >
            {languages.map(l => (
              <option key={l.code} value={l.code} style={{ background: '#0f172a', color: '#f8fafc' }}>
                {l.name}
              </option>
            ))}
          </select>
        </div>

        <Link to="/" className="nav-link">
          <HomeIcon size={18} /> Home
        </Link>
        {user ? (
          <>
            {isAdmin ? (
              <Link to="/admin" className="nav-link">
                <Settings size={18} /> Admin Panel
              </Link>
            ) : (
              <>
                <Link to="/dashboard" className="nav-link">
                  <LayoutDashboard size={18} /> Dashboard
                </Link>
                <Link to="/apply" className="nav-link">
                  <FileText size={18} /> Apply
                </Link>
                <Link to="/eligibility" className="nav-link">
                  <CheckCircle size={18} /> Check Eligibility
                </Link>
              </>
            )}
            <button onClick={handleLogout} className="btn-logout">
              <LogOut size={16} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-secondary">Login</Link>
            <Link to="/register" className="btn-primary">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
