import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import api from '../../api/client';
import { useFormStore } from '../../store/formStore';
import { btnStyle, btnSecondaryStyle, errorStyle } from '../../utils/styles';

export default function Stage5({ onBack }) {
  const { formId, formData, resetForm } = useFormStore();
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [notes, setNotes] = useState('');
  const [termsError, setTermsError] = useState('');
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!termsAccepted) { setTermsError('You must accept terms to proceed'); return; }
    setTermsError('');
    setServerError('');
    setIsLoading(true);
    try {
      const fd = new FormData();
      fd.append('formId', formId);
      fd.append('termsAccepted', termsAccepted);
      if (notes) fd.append('additionalNotes', notes);
      await api.post('/forms/stage5', fd);
      setSubmitted(true);
      setTimeout(() => { resetForm(); navigate({ to: '/forms' }); }, 2500);
    } catch (e) {
      setServerError(e.response?.data?.message || 'Submission failed');
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem 0' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
        <h3 style={{ color: '#2ecc71', marginBottom: '0.5rem' }}>Application Submitted!</h3>
        <p style={{ color: '#666' }}>Redirecting to your applications list...</p>
      </div>
    );
  }

  const { stage1, stage2, stage3 } = formData;

  const Section = ({ title, data }) => (
    <div style={{ marginBottom: '1.5rem', background: '#f8fafc', borderRadius: '10px', padding: '1rem' }}>
      <h4 style={{ color: '#1a1a2e', marginBottom: '0.75rem', fontSize: '0.95rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '6px' }}>
        {title}
      </h4>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
        {Object.entries(data).filter(([, v]) => v).map(([k, v]) => (
          <div key={k}>
            <span style={{ color: '#999', fontSize: '0.8rem', textTransform: 'capitalize' }}>
              {k.replace(/([A-Z])/g, ' $1')}
            </span>
            <div style={{ color: '#333', fontSize: '0.9rem', fontWeight: 500 }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <h3 style={{ color: '#1a1a2e', marginBottom: '0.25rem' }}>Review & Submit</h3>
      <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Please review your information before submitting.</p>

      {serverError && <div style={errorStyle}>{serverError}</div>}

      {stage1 && Object.keys(stage1).length > 0 && <Section title="👤 Basic Information" data={stage1} />}
      {stage2 && Object.keys(stage2).length > 0 && <Section title="📍 Address Details" data={stage2} />}
      {stage3 && Object.keys(stage3).length > 0 && <Section title="💼 Professional Details" data={stage3} />}

      <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '1rem', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', gap: '8px', color: '#16a34a', fontSize: '0.9rem', alignItems: 'center' }}>
          <span>📄</span> Documents uploaded successfully
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', color: '#555', fontWeight: 500, fontSize: '0.9rem', marginBottom: '6px' }}>
          Additional Notes (optional)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="Any additional information you'd like to share..."
          style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #ddd', borderRadius: '8px', fontSize: '0.9rem', resize: 'vertical', boxSizing: 'border-box' }}
        />
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => setTermsAccepted(e.target.checked)}
            style={{ marginTop: '3px', width: '16px', height: '16px', cursor: 'pointer' }}
          />
          <span style={{ color: '#555', fontSize: '0.9rem', lineHeight: 1.5 }}>
            I confirm that all information provided is accurate and I agree to the{' '}
            <span style={{ color: '#3498db' }}>Terms & Conditions</span> and{' '}
            <span style={{ color: '#3498db' }}>Privacy Policy</span>. *
          </span>
        </label>
        {termsError && <div style={{ color: '#e74c3c', fontSize: '0.8rem', marginTop: '4px' }}>{termsError}</div>}
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button type="button" style={btnSecondaryStyle} onClick={onBack}>← Back</button>
          <button type="submit" style={{ ...btnStyle, background: '#2ecc71', minWidth: '160px' }} disabled={isLoading}>
            {isLoading ? 'Submitting...' : '✅ Submit Application'}
          </button>
        </div>
      </form>
    </div>
  );
}
