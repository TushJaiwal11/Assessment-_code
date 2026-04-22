import { useState, useEffect, useCallback } from 'react';
import { Link } from '@tanstack/react-router';
import api from '../api/client';
import { cardStyle, btnStyle } from '../utils/styles';

const STATUS_COLORS = {
  COMPLETED: { bg: '#dcfce7', color: '#16a34a', label: '✅ Completed' },
  IN_PROGRESS: { bg: '#fef9c3', color: '#ca8a04', label: '⏳ In Progress' },
};

export default function FormListPage() {
  const [forms, setForms] = useState([]);
  const [pagination, setPagination] = useState({ page: 0, size: 10, totalPages: 0, totalElements: 0 });
  const [status, setStatus] = useState('');
  const [sortDir, setSortDir] = useState('desc');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchForms = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({
        page: pagination.page,
        size: pagination.size,
        sortBy: 'createdAt',
        sortDir,
        ...(status && { status }),
      });
      const { data } = await api.get(`/forms?${params}`);
      setForms(data.data.content);
      setPagination((p) => ({
        ...p,
        totalPages: data.data.totalPages,
        totalElements: data.data.totalElements,
      }));
    } catch (e) {
      setError('Failed to load forms');
    } finally {
      setIsLoading(false);
    }
  }, [pagination.page, pagination.size, status, sortDir]);

  useEffect(() => { fetchForms(); }, [fetchForms]);

  const handlePageChange = (newPage) =>
    setPagination((p) => ({ ...p, page: newPage }));

  const formatDate = (dateStr) =>
    dateStr ? new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ color: '#1a1a2e', marginBottom: '0.25rem' }}>My Applications</h2>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>
            {pagination.totalElements} total application{pagination.totalElements !== 1 ? 's' : ''}
          </p>
        </div>
        <Link to="/form">
          <button style={btnStyle}>+ New Application</button>
        </Link>
      </div>

      {/* Filters */}
      <div style={{ ...cardStyle, padding: '1rem 1.5rem', marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <label style={{ color: '#555', fontSize: '0.9rem', fontWeight: 500 }}>Status:</label>
          <select
            value={status}
            onChange={(e) => { setStatus(e.target.value); setPagination((p) => ({ ...p, page: 0 })); }}
            style={{ padding: '6px 12px', border: '1.5px solid #ddd', borderRadius: '6px', fontSize: '0.9rem', cursor: 'pointer' }}
          >
            <option value="">All</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <label style={{ color: '#555', fontSize: '0.9rem', fontWeight: 500 }}>Sort:</label>
          <select
            value={sortDir}
            onChange={(e) => setSortDir(e.target.value)}
            style={{ padding: '6px 12px', border: '1.5px solid #ddd', borderRadius: '6px', fontSize: '0.9rem', cursor: 'pointer' }}
          >
            <option value="desc">Newest First</option>
            <option value="asc">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Error */}
      {error && <div style={{ color: '#e74c3c', marginBottom: '1rem', padding: '12px', background: '#fef2f2', borderRadius: '8px' }}>{error}</div>}

      {/* Loading */}
      {isLoading && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#999' }}>Loading applications...</div>
      )}

      {/* Empty */}
      {!isLoading && forms.length === 0 && (
        <div style={{ ...cardStyle, textAlign: 'center', padding: '3rem', color: '#999' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
          <p>No applications found. <Link to="/form" style={{ color: '#3498db' }}>Start your first one!</Link></p>
        </div>
      )}

      {/* Form List */}
      {!isLoading && forms.map((form) => {
        const s = STATUS_COLORS[form.status] || STATUS_COLORS.IN_PROGRESS;
        return (
          <div key={form.id} style={{ ...cardStyle, marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                <span style={{ fontWeight: 700, color: '#1a1a2e', fontSize: '1.05rem' }}>
                  {form.firstName ? `${form.firstName} ${form.lastName || ''}` : `Application #${form.id}`}
                </span>
                <span style={{ background: s.bg, color: s.color, padding: '2px 10px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 600 }}>
                  {s.label}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '1.5rem', color: '#666', fontSize: '0.85rem', flexWrap: 'wrap' }}>
                <span>📋 Stage {form.currentStage} / 5</span>
                {form.email && <span>✉️ {form.email}</span>}
                {form.jobTitle && <span>💼 {form.jobTitle}</span>}
                <span>📅 {formatDate(form.createdAt)}</span>
              </div>
            </div>
            <div>
              <div style={{
                width: '120px', height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden'
              }}>
                <div style={{
                  height: '100%',
                  width: `${(form.currentStage / 5) * 100}%`,
                  background: form.status === 'COMPLETED' ? '#2ecc71' : '#3498db',
                  borderRadius: '3px', transition: 'width 0.3s',
                }} />
              </div>
              <div style={{ fontSize: '0.75rem', color: '#999', marginTop: '4px', textAlign: 'center' }}>
                {Math.round((form.currentStage / 5) * 100)}% complete
              </div>
            </div>
          </div>
        );
      })}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '1.5rem' }}>
          <button
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={pagination.page === 0}
            style={{ ...btnStyle, opacity: pagination.page === 0 ? 0.4 : 1, padding: '8px 16px', fontSize: '0.9rem' }}
          >
            ← Prev
          </button>

          {Array.from({ length: pagination.totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => handlePageChange(i)}
              style={{
                padding: '8px 14px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                background: i === pagination.page ? '#1a1a2e' : '#e2e8f0',
                color: i === pagination.page ? 'white' : '#555',
                fontWeight: i === pagination.page ? 700 : 400,
              }}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(pagination.page + 1)}
            disabled={pagination.page === pagination.totalPages - 1}
            style={{ ...btnStyle, opacity: pagination.page === pagination.totalPages - 1 ? 0.4 : 1, padding: '8px 16px', fontSize: '0.9rem' }}
          >
            Next →
          </button>
        </div>
      )}

      {/* Page info */}
      {forms.length > 0 && (
        <div style={{ textAlign: 'center', color: '#999', fontSize: '0.85rem', marginTop: '1rem' }}>
          Showing {pagination.page * pagination.size + 1}–{Math.min((pagination.page + 1) * pagination.size, pagination.totalElements)} of {pagination.totalElements}
        </div>
      )}
    </div>
  );
}
