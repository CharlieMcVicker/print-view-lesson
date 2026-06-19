import React from 'react';

interface WorksheetHeaderProps {
  title: string;
  description: string;
  mode: 'worksheet' | 'key';
  setMode: (mode: 'worksheet' | 'key') => void;
  stripHyphens: boolean;
  setStripHyphens: (strip: boolean) => void;
  dropVowels: boolean;
  setDropVowels: (drop: boolean) => void;
}

export const WorksheetHeader: React.FC<WorksheetHeaderProps> = ({
  title,
  description,
  mode,
  setMode,
  stripHyphens,
  setStripHyphens,
  dropVowels,
  setDropVowels,
}) => {
  return (
    <div className="worksheet-header">
      <div className="controls no-print">
        <button
          className={`mode-btn ${mode === 'worksheet' ? 'active' : ''}`}
          onClick={() => setMode('worksheet')}
        >
          📝 Student Worksheet
        </button>
        <button
          className={`mode-btn ${mode === 'key' ? 'active' : ''}`}
          onClick={() => setMode('key')}
        >
          🔑 Answer Key
        </button>
        <button
          className={`mode-btn ${stripHyphens ? 'active' : ''}`}
          onClick={() => setStripHyphens(!stripHyphens)}
        >
          {stripHyphens ? '✂️ Strip Hyphens' : '➖ Keep Hyphens'}
        </button>
        <button
          className={`mode-btn ${dropVowels ? 'active' : ''}`}
          onClick={() => setDropVowels(!dropVowels)}
        >
          {dropVowels ? '🔇 Drop (Vowels)' : '🔊 Keep (Vowels)'}
        </button>
        <button onClick={() => window.print()} className="print-btn">
          🖨️ Print Worksheet
        </button>
      </div>

      <div className="print-header">
        <div className="header-fields">
          <div className="field"><strong>Name:</strong> _____________________________________</div>
          <div className="field"><strong>Date:</strong> ________________________</div>
        </div>
        <div className="header-badge">
          {mode === 'key' ? 'ANSWER KEY' : 'STUDENT WORKSHEET'}
        </div>
      </div>

      <h1 className="worksheet-title">{title}</h1>
      <p className="worksheet-description">{description}</p>
      <div className="header-divider"></div>
    </div>
  );
};
