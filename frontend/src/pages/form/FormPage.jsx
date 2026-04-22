import { useState } from 'react';
import { cardStyle } from '../../utils/styles';
import StageIndicator from '../../components/StageIndicator';
import Stage1 from './Stage1';
import Stage2 from './Stage2';
import Stage3 from './Stage3';
import Stage4 from './Stage4';
import Stage5 from './Stage5';
import { useFormStore } from '../../store/formStore';

export default function FormPage() {
  const { currentStage } = useFormStore();
  const [activeStage, setActiveStage] = useState(
    currentStage > 0 ? currentStage : 1
  );

  const goNext = () => setActiveStage((s) => Math.min(s + 1, 5));
  const goBack = () => setActiveStage((s) => Math.max(s - 1, 1));

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto' }}>
      <h2 style={{ color: '#1a1a2e', marginBottom: '0.5rem' }}>Multi-Stage Application Form</h2>
      <p style={{ color: '#666', marginBottom: '2rem', fontSize: '0.9rem' }}>
        Your progress is saved automatically. You can resume from where you left off.
      </p>

      <StageIndicator currentStage={activeStage} />

      <div style={cardStyle}>
        {activeStage === 1 && <Stage1 onNext={goNext} />}
        {activeStage === 2 && <Stage2 onNext={goNext} onBack={goBack} />}
        {activeStage === 3 && <Stage3 onNext={goNext} onBack={goBack} />}
        {activeStage === 4 && <Stage4 onNext={goNext} onBack={goBack} />}
        {activeStage === 5 && <Stage5 onBack={goBack} />}
      </div>
    </div>
  );
}
