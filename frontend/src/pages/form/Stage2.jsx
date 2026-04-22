import { useForm } from '@tanstack/react-form';
import api from '../../api/client';
import { useFormStore } from '../../store/formStore';
import { inputStyle, btnStyle, btnSecondaryStyle, labelStyle, errorStyle } from '../../utils/styles';
import { useState } from 'react';

export default function Stage2({ onNext, onBack }) {
  const { formId, formData, setStageData, setCurrentStage } = useFormStore();
  const [serverError, setServerError] = useState('');

  const form = useForm({
    defaultValues: formData.stage2,
    onSubmit: async ({ value }) => {
      setServerError('');
      try {
        const fd = new FormData();
        fd.append('formId', formId);
        Object.entries(value).forEach(([k, v]) => v && fd.append(k, v));

        const { data } = await api.post('/forms/stage2', fd);
        setStageData('stage2', value);
        setCurrentStage(2);
        onNext();
      } catch (e) {
        setServerError(e.response?.data?.message || 'Failed to save Stage 2');
      }
    },
  });

  const fields = [
    { name: 'addressLine1', label: 'Address Line 1', placeholder: 'Street address', required: true, full: true },
    { name: 'addressLine2', label: 'Address Line 2', placeholder: 'Apt, Suite, etc. (optional)', required: false, full: true },
    { name: 'city', label: 'City', placeholder: 'Pune', required: true },
    { name: 'state', label: 'State', placeholder: 'Maharashtra', required: true },
    { name: 'pinCode', label: 'PIN Code', placeholder: '411001', required: true },
    { name: 'country', label: 'Country', placeholder: 'India', required: true },
  ];

  return (
    <div>
      <h3 style={{ color: '#1a1a2e', marginBottom: '0.25rem' }}>Address Details</h3>
      <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Your current residential address.</p>

      {serverError && <div style={errorStyle}>{serverError}</div>}

      <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {fields.map((f) => (
            <div key={f.name} style={{ gridColumn: f.full ? '1 / -1' : 'auto' }}>
              <form.Field
                name={f.name}
                validators={{ onChange: ({ value }) => f.required && !value ? `${f.label} is required` : undefined }}
              >
                {(field) => (
                  <div>
                    <label style={labelStyle}>{f.label} {f.required && '*'}</label>
                    <input
                      style={inputStyle}
                      placeholder={f.placeholder}
                      value={field.state.value || ''}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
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
                {isSubmitting ? 'Saving...' : 'Next: Professional →'}
              </button>
            )}
          </form.Subscribe>
        </div>
      </form>
    </div>
  );
}
