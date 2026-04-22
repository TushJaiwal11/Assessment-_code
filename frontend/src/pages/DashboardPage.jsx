import { Link } from '@tanstack/react-router';
import { useAuthStore } from '../store/authStore';
import { useFormStore } from '../store/formStore';
import { cardStyle, btnStyle } from '../utils/styles';

export default function DashboardPage() {
  const { username } = useAuthStore();
  const { resetForm } = useFormStore();

  const handleNewForm = () => {
    resetForm();
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ color: '#1a1a2e', marginBottom: '0.5rem' }}>Welcome back, {username}! 👋</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>What would you like to do today?</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
        <div style={{ ...cardStyle, borderTop: '4px solid #3498db' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📋</div>
          <h3 style={{ color: '#1a1a2e', marginBottom: '0.5rem' }}>New Application</h3>
          <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Start a new multi-stage application form. You can save your progress and resume later.
          </p>
          <Link to="/form" onClick={handleNewForm}>
            <button style={btnStyle}>Start New Form</button>
          </Link>
        </div>

        <div style={{ ...cardStyle, borderTop: '4px solid #2ecc71' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📂</div>
          <h3 style={{ color: '#1a1a2e', marginBottom: '0.5rem' }}>My Applications</h3>
          <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            View all your submitted and in-progress applications with pagination and filtering.
          </p>
          <Link to="/forms">
            <button style={{ ...btnStyle, background: '#2ecc71' }}>View Forms</button>
          </Link>
        </div>

        <div style={{ ...cardStyle, borderTop: '4px solid #9b59b6' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔐</div>
          <h3 style={{ color: '#1a1a2e', marginBottom: '0.5rem' }}>JWT Auth Active</h3>
          <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Access tokens expire in 1 min and auto-refresh. Tokens stored in HTTP-only cookies + header.
          </p>
          <span style={{ fontSize: '0.85rem', color: '#2ecc71', fontWeight: 600 }}>✅ Authenticated</span>
        </div>
      </div>

      <div style={{ ...cardStyle, marginTop: '2rem', background: '#f8fafc' }}>
        <h3 style={{ color: '#1a1a2e', marginBottom: '1rem' }}>📖 API Endpoints Summary</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.85rem' }}>
          {[
            ['POST /api/auth/register', 'Register new user'],
            ['POST /api/auth/login', 'Login & get tokens'],
            ['POST /api/auth/refresh', 'Refresh access token'],
            ['POST /api/auth/logout', 'Logout & revoke tokens'],
            ['POST /api/forms/stage1', 'Save basic info (multipart)'],
            ['POST /api/forms/stage2', 'Save address (multipart)'],
            ['POST /api/forms/stage3', 'Save professional (multipart)'],
            ['POST /api/forms/stage4', 'Upload documents (multipart)'],
            ['POST /api/forms/stage5', 'Submit form (multipart)'],
            ['GET /api/forms', 'List forms (paginated)'],
            ['GET /api/forms/:id', 'Get single form'],
          ].map(([endpoint, desc]) => (
            <div key={endpoint} style={{ padding: '8px 12px', background: 'white', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
              <code style={{ color: '#3498db', fontSize: '0.8rem' }}>{endpoint}</code>
              <div style={{ color: '#666', marginTop: '2px' }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
