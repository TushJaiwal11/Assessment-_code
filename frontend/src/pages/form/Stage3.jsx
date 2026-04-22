import { useForm } from '@tanstack/react-form';
import api from '../../api/client';
import { useFormStore } from '../../store/formStore';
import { inputStyle, btnStyle, btnSecondaryStyle, labelStyle, errorStyle } from '../../utils/styles';
import { useState } from 'react';

export default function Stage3({ onNext, onBack }) {
  const { formId, formData, setStageData, setCurrentStage } = useFormStore();
  const [serverError, setServerError] = useState('');

  const form = useForm({
    defaultValues: formData.stage3,
    onSubmit: async ({ value }) => {
      setServerError('');
      try {
        const fd = new FormData();
        fd.append('formId', formId);
        Object.entries(value).forEach(([k, v]) => v && fd.append(k, v));

        await api.post('/forms/stage3', fd);
        setStageData('stage3', value);
        setCurrentStage(3);
        onNext();
      } catch (e) {
        setServerError(e.response?.data?.message || 'Failed to save Stage 3');
      }
    },
  });

  return (
    <div>
      <h3 style={{ color: '#1a1a2e', marginBottom: '0.25rem' }}>Professional Details</h3>
      <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Your work experience and skills.</p>

      {serverError && <div style={errorStyle}>{serverError}</div>}

      <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {[
            { name: 'jobTitle', label: 'Job Title', placeholder: 'Software Engineer', required: true },
            { name: 'company', label: 'Company', placeholder: 'Acme Corp', required: true },
            { name: 'experience', label: 'Years of Experience', placeholder: '3', type: 'number', required: true },
            { name: 'linkedinUrl', label: 'LinkedIn URL', placeholder: 'https://linkedin.com/in/...', required: false },
            { name: 'skills', label: 'Skills (comma separated)', placeholder: 'Java, React, Spring Boot', required: true, full: true },
          ].map((f) => (
            <div key={f.name} style={{ gridColumn: f.full ? '1 / -1' : 'auto' }}>
              <form.Field
                name={f.name}
                validators={{ onChange: ({ value }) => f.required && !value ? `${f.label} is required` : undefined }}
              >
                {(field) => (
                  <div>
                    <label style={labelStyle}>{f.label} {f.required && '*'}</label>
                    {f.name === 'skills' ? (
                      <textarea
                        style={{ ...inputStyle, resize: 'vertical', minHeight: '70px' }}
                        placeholder={f.placeholder}
                        value={field.state.value || ''}
                        onChange={(e) => field.handleChange(e.target.value)}
                      />
                    ) : (
                      <input
                        type={f.type || 'text'}
                        style={inputStyle}
                        placeholder={f.placeholder}
                        value={field.state.value || ''}
                        onChange={(e) => field.handleChange(e.target.value)}
                      />
                    )}
                    {field.state.meta.errors.length > 0 && (
                      <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{field.state.meta.errors[0]}</span>
                    )}
                  </div>
                )}
              </form.Field>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
          <button type="button" style={btnSecondaryStyle} onClick={onBack}>← Back</button>
          <form.Subscribe selector={(s) => s.isSubmitting}>
            {(isSubmitting) => (
              <button type="submit" style={btnStyle} disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : 'Next: Documents →'}
              </button>
            )}
          </form.Subscribe>
        </div>
      </form>
    </div>
  );
}
