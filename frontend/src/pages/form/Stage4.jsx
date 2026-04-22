import { useState, useRef } from 'react';
import api from '../../api/client';
import { useFormStore } from '../../store/formStore';
import { btnStyle, btnSecondaryStyle, errorStyle } from '../../utils/styles';

export default function Stage4({ onNext, onBack }) {
  const { formId, setStageData, setCurrentStage } = useFormStore();
  const [resume, setResume] = useState(null);
  const [idProof, setIdProof] = useState(null);
  const [additionalDocs, setAdditionalDocs] = useState([]);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const additionalRef = useRef();

  const validate = () => {
    const errs = {};
    if (!resume) errs.resume = 'Resume is required';
    if (!idProof) errs.idProof = 'ID Proof is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setIsLoading(true);
    setServerError('');
    try {
      const fd = new FormData();
      fd.append('formId', formId);
      fd.append('resume', resume);
      fd.append('idProof', idProof);
      additionalDocs.forEach((doc) => fd.append('additionalDocs', doc));

      await api.post('/forms/stage4', fd);
      setStageData('stage4', { resumeName: resume.name, idProofName: idProof.name });
      setCurrentStage(4);
      onNext();
    } catch (e) {
      setServerError(e.response?.data?.message || 'Failed to upload documents');
    } finally {
      setIsLoading(false);
    }
  };

  const FileDropZone = ({ label, file, onFile, accept, error, required }) => (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ display: 'block', marginBottom: '6px', color: '#555', fontWeight: 500, fontSize: '0.9rem' }}>
        {label} {required && '*'}
      </label>
      <div
        style={{
          border: `2px dashed ${error ? '#e74c3c' : file ? '#2ecc71' : '#ddd'}`,
          borderRadius: '10px', padding: '1.5rem', textAlign: 'center',
          background: file ? '#f0fdf4' : '#fafafa', cursor: 'pointer', transition: 'all 0.2s',
        }}
        onClick={() => document.getElementById(`file-${label}`).click()}
      >
        <input
          id={`file-${label}`}
          type="file"
          accept={accept}
          style={{ display: 'none' }}
          onChange={(e) => onFile(e.target.files[0])}
        />
        {file ? (
          <div>
            <div style={{ fontSize: '1.5rem' }}>✅</div>
            <div style={{ color: '#2ecc71', fontWeight: 500, marginTop: '4px' }}>{file.name}</div>
            <div style={{ color: '#999', fontSize: '0.8rem' }}>({(file.size / 1024).toFixed(1)} KB) — click to change</div>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: '2rem', color: '#ccc' }}>📎</div>
            <div style={{ color: '#999', marginTop: '4px' }}>Click to upload {label}</div>
            <div style={{ color: '#bbb', fontSize: '0.8rem' }}>PDF, JPG, PNG — max 10MB</div>
          </div>
        )}
      </div>
      {error && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{error}</span>}
    </div>
  );

  return (
    <div>
      <h3 style={{ color: '#1a1a2e', marginBottom: '0.25rem' }}>Document Upload</h3>
      <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Upload your required documents.</p>

      {serverError && <div style={errorStyle}>{serverError}</div>}

      <form onSubmit={handleSubmit}>
        <FileDropZone
          label="Resume / CV"
          file={resume}
          onFile={setResume}
          accept=".pdf,.doc,.docx"
          error={errors.resume}
          required
        />
        <FileDropZone
          label="ID Proof (Aadhar / Passport)"
          file={idProof}
          onFile={setIdProof}
          accept=".pdf,.jpg,.jpeg,.png"
          error={errors.idProof}
          required
        />

        {/* Additional Documents */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '6px', color: '#555', fontWeight: 500, fontSize: '0.9rem' }}>
            Additional Documents (optional — multiple allowed)
          </label>
          <button
            type="button"
            style={{ ...btnSecondaryStyle, fontSize: '0.85rem', padding: '8px 16px' }}
            onClick={() => additionalRef.current.click()}
          >
            + Add More Documents
          </button>
          <input
            ref={additionalRef}
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
            style={{ display: 'none' }}
            onChange={(e) => setAdditionalDocs((prev) => [...prev, ...Array.from(e.target.files)])}
          />
          {additionalDocs.length > 0 && (
            <div style={{ marginTop: '0.75rem', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {additionalDocs.map((doc, i) => (
                <span key={i} style={{
                  background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '20px',
                  padding: '4px 12px', fontSize: '0.8rem', color: '#3b82f6', display: 'flex', alignItems: 'center', gap: '6px'
                }}>
                  📄 {doc.name}
                  <span
                    style={{ cursor: 'pointer', color: '#e74c3c', fontWeight: 700 }}
                    onClick={() => setAdditionalDocs((prev) => prev.filter((_, idx) => idx !== i))}
                  >×</span>
                </span>
              ))}
            </div>
          )}
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
          <button type="button" style={btnSecondaryStyle} onClick={onBack}>← Back</button>
          <button type="submit" style={btnStyle} disabled={isLoading}>
            {isLoading ? 'Uploading...' : 'Next: Review →'}
          </button>
        </div>
      </form>
    </div>
  );
}
