import { useForm } from '@tanstack/react-form';
import api from '../../api/client';
import { useFormStore } from '../../store/formStore';
import { inputStyle, btnStyle, labelStyle, errorStyle } from '../../utils/styles';
import { useState } from 'react';

export default function Stage1({ onNext }) {
  const { formId, formData, setFormId, setStageData, setCurrentStage } = useFormStore();
  const [serverError, setServerError] = useState('');

  const form = useForm({
    defaultValues: formData.stage1,
    onSubmit: async ({ value }) => {
      setServerError('');
      try {
        const fd = new FormData();
        if (formId) fd.append('formId', formId);
        Object.entries(value).forEach(([k, v]) => fd.append(k, v));

        const { data } = await api.post('/forms/stage1', fd);
        setFormId(data.data.id);
        setStageData('stage1', value);
        setCurrentStage(1);
        onNext();
      } catch (e) {
        setServerError(e.response?.data?.message || 'Failed to save Stage 1');
      }
    },
  });

  const fields = [
    { name: 'firstName', label: 'First Name', placeholder: 'John', validate: (v) => !v ? 'Required' : undefined },
    { name: 'lastName', label: 'Last Name', placeholder: 'Doe', validate: (v) => !v ? 'Required' : undefined },
    { name: 'email', label: 'Email Address', placeholder: 'john@example.com', type: 'email',
      validate: (v) => !v ? 'Required' : !/\S+@\S+\.\S+/.test(v) ? 'Invalid email' : undefined },
    { name: 'phone', label: 'Phone Number', placeholder: '+91 9876543210',
      validate: (v) => !v ? 'Required' : v.length < 10 ? 'Invalid phone' : undefined },
    { name: 'dateOfBirth', label: 'Date of Birth', type: 'date',
      validate: (v) => !v ? 'Required' : undefined },
  ];

  return (
    <div>
      <h3 style={{ color: '#1a1a2e', marginBottom: '0.25rem' }}>Basic Information</h3>
      <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Tell us about yourself.</p>

      {serverError && <div style={errorStyle}>{serverError}</div>}

      <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {fields.map((f) => (
            <div key={f.name} style={{ gridColumn: ['email', 'phone'].includes(f.name) ? '1 / -1' : 'auto' }}>
              <form.Field name={f.name} validators={{ onChange: ({ value }) => f.validate(value) }}>
                {(field) => (
                  <div>
                    <label style={labelStyle}>{f.label} *</label>
                    <input
                      type={f.type || 'text'}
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

        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
          <form.Subscribe selector={(s) => s.isSubmitting}>
            {(isSubmitting) => (
              <button type="submit" style={btnStyle} disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : 'Next: Address →'}
              </button>
            )}
          </form.Subscribe>
        </div>
      </form>
    </div>
  );
}
