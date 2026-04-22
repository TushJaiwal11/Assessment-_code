import { Outlet, Link, useNavigate } from '@tanstack/react-router';
import { useAuthStore } from '../store/authStore';

export default function RootLayout() {
  const { isAuthenticated, username, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate({ to: '/login' });
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fa', fontFamily: 'Inter, sans-serif' }}>
      <nav style={{
        background: '#1a1a2e', color: 'white', padding: '0 2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: '60px', boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
      }}>
        <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none', fontWeight: 700, fontSize: '1.2rem' }}>
          🚀 CX Platform
        </Link>
        {isAuthenticated && (
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link to="/dashboard" style={navLinkStyle}>Dashboard</Link>
            <Link to="/form" style={navLinkStyle}>New Form</Link>
            <Link to="/forms" style={navLinkStyle}>My Forms</Link>
            <span style={{ color: '#aaa', fontSize: '0.9rem' }}>👤 {username}</span>
            <button onClick={handleLogout} style={logoutBtnStyle}>Logout</button>
          </div>
        )}
      </nav>
      <main style={{ padding: '2rem' }}>
        <Outlet />
      </main>
    </div>
  );
}

const navLinkStyle = {
  color: '#ccc', textDecoration: 'none', fontSize: '0.95rem',
  padding: '4px 8px', borderRadius: '4px',
  transition: 'color 0.2s',
};

const logoutBtnStyle = {
  background: '#e74c3c', color: 'white', border: 'none',
  padding: '6px 14px', borderRadius: '6px', cursor: 'pointer',
  fontSize: '0.9rem',
};
