import { useForm } from '@tanstack/react-form';
import { useNavigate, Link } from '@tanstack/react-router';
import { useAuthStore } from '../store/authStore';
import { useState } from 'react';
import { cardStyle, inputStyle, btnStyle, errorStyle } from '../utils/styles';

export default function LoginPage() {
  const { login } = useAuthStore();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');

  const form = useForm({
    defaultValues: { username: '', password: '' },
    onSubmit: async ({ value }) => {
      setServerError('');
      try {
        await login(value.username, value.password);
        navigate({ to: '/dashboard' });
      } catch (e) {
        setServerError(e.response?.data?.message || 'Login failed');
      }
    },
  });

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div style={{ ...cardStyle, width: '100%', maxWidth: '420px' }}>
        <h2 style={{ marginBottom: '1.5rem', color: '#1a1a2e' }}>Sign In</h2>

        {serverError && <div style={errorStyle}>{serverError}</div>}

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
          <form.Field name="username" validators={{ onChange: ({ value }) => !value ? 'Username is required' : undefined }}>
            {(field) => (
              <div style={{ marginBottom: '1rem' }}>
                <label style={labelStyle}>Username</label>
                <input
                  style={inputStyle}
                  placeholder="Enter username"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors.length > 0 && (
                  <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{field.state.meta.errors[0]}</span>
                )}
              </div>
            )}
          </form.Field>

          <form.Field name="password" validators={{ onChange: ({ value }) => !value ? 'Password is required' : undefined }}>
            {(field) => (
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={labelStyle}>Password</label>
                <input
                  type="password"
                  style={inputStyle}
                  placeholder="Enter password"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors.length > 0 && (
                  <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{field.state.meta.errors[0]}</span>
                )}
              </div>
            )}
          </form.Field>

          <form.Subscribe selector={(s) => s.isSubmitting}>
            {(isSubmitting) => (
              <button type="submit" style={{ ...btnStyle, width: '100%' }} disabled={isSubmitting}>
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </button>
            )}
          </form.Subscribe>
        </form>

        <p style={{ marginTop: '1rem', textAlign: 'center', color: '#666' }}>
          Don't have an account? <Link to="/register" style={{ color: '#3498db' }}>Register</Link>
        </p>
      </div>
    </div>
  );
}

const labelStyle = { display: 'block', marginBottom: '4px', color: '#555', fontWeight: 500, fontSize: '0.9rem' };
