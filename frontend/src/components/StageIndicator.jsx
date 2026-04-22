const STAGES = [
  { num: 1, label: 'Basic Info' },
  { num: 2, label: 'Address' },
  { num: 3, label: 'Professional' },
  { num: 4, label: 'Documents' },
  { num: 5, label: 'Submit' },
];

export default function StageIndicator({ currentStage }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem', overflowX: 'auto', paddingBottom: '8px' }}>
      {STAGES.map((stage, idx) => (
        <div key={stage.num} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px'
          }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: '0.9rem',
              background: currentStage > stage.num ? '#2ecc71'
                : currentStage === stage.num ? '#1a1a2e' : '#e2e8f0',
              color: currentStage >= stage.num ? 'white' : '#999',
              transition: 'all 0.3s',
            }}>
              {currentStage > stage.num ? '✓' : stage.num}
            </div>
            <span style={{
              fontSize: '0.75rem', fontWeight: 500,
              color: currentStage >= stage.num ? '#1a1a2e' : '#aaa',
              whiteSpace: 'nowrap',
            }}>
              {stage.label}
            </span>
          </div>
          {idx < STAGES.length - 1 && (
            <div style={{
              width: '60px', height: '2px', margin: '0 8px', marginBottom: '22px',
              background: currentStage > stage.num ? '#2ecc71' : '#e2e8f0',
              transition: 'background 0.3s',
            }} />
          )}
        </div>
      ))}
    </div>
  );
}
