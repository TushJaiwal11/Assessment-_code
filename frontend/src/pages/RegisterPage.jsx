import { useForm } from '@tanstack/react-form';
import { useNavigate, Link } from '@tanstack/react-router';
import { useAuthStore } from '../store/authStore';
import { useState } from 'react';
import { cardStyle, inputStyle, btnStyle, errorStyle, labelStyle } from '../utils/styles';

export default function RegisterPage() {
  const { register } = useAuthStore();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');

  const form = useForm({
    defaultValues: { username: '', email: '', password: '', confirmPassword: '' },
    onSubmit: async ({ value }) => {
      setServerError('');
      if (value.password !== value.confirmPassword) {
        setServerError('Passwords do not match');
        return;
      }
      try {
        await register(value.username, value.email, value.password);
        navigate({ to: '/dashboard' });
      } catch (e) {
        setServerError(e.response?.data?.message || 'Registration failed');
      }
    },
  });

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div style={{ ...cardStyle, width: '100%', maxWidth: '440px' }}>
        <h2 style={{ marginBottom: '1.5rem', color: '#1a1a2e' }}>Create Account</h2>

        {serverError && <div style={errorStyle}>{serverError}</div>}

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
          {[
            { name: 'username', label: 'Username', type: 'text', placeholder: 'Choose a username',
              validate: (v) => !v ? 'Required' : v.length < 3 ? 'Min 3 characters' : undefined },
            { name: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com',
              validate: (v) => !v ? 'Required' : !/\S+@\S+\.\S+/.test(v) ? 'Invalid email' : undefined },
            { name: 'password', label: 'Password', type: 'password', placeholder: 'Min 6 characters',
              validate: (v) => !v ? 'Required' : v.length < 6 ? 'Min 6 characters' : undefined },
            { name: 'confirmPassword', label: 'Confirm Password', type: 'password', placeholder: 'Repeat password',
              validate: (v) => !v ? 'Required' : undefined },
          ].map((f) => (
            <form.Field key={f.name} name={f.name} validators={{ onChange: ({ value }) => f.validate(value) }}>
              {(field) => (
                <div style={{ marginBottom: '1rem' }}>
                  <label style={labelStyle}>{f.label}</label>
                  <input
                    type={f.type}
                    style={inputStyle}
                    placeholder={f.placeholder}
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{field.state.meta.errors[0]}</span>
                  )}
                </div>
              )}
            </form.Field>
          ))}

          <form.Subscribe selector={(s) => s.isSubmitting}>
            {(isSubmitting) => (
              <button type="submit" style={{ ...btnStyle, width: '100%', marginTop: '0.5rem' }} disabled={isSubmitting}>
                {isSubmitting ? 'Creating account...' : 'Register'}
              </button>
            )}
          </form.Subscribe>
        </form>

        <p style={{ marginTop: '1rem', textAlign: 'center', color: '#666' }}>
          Already have an account? <Link to="/login" style={{ color: '#3498db' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
