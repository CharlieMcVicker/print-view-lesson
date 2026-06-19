import React from 'react';
import type { ContextModule } from '../types/lesson';

interface ContextModuleViewProps {
  module: ContextModule;
  index: number;
  isHidden: boolean;
  onToggleVisibility: () => void;
}

export const ContextModuleView: React.FC<ContextModuleViewProps> = ({
  module,
  isHidden,
  onToggleVisibility,
}) => {
  return (
    <div className={`module-section context-section ${isHidden ? 'no-print module-hidden' : ''}`}>
      <div className="module-header-controls no-print">
        <span className="module-type-badge">Reading Passage</span>
        <button
          type="button"
          className={`toggle-print-btn ${isHidden ? 'hidden-state' : 'visible-state'}`}
          onClick={onToggleVisibility}
          title={isHidden ? "Show module in print view" : "Hide module from print view"}
        >
          <span className="toggle-icon">{isHidden ? '❌ Hidden from Print' : '✓ Visible in Print'}</span>
        </button>
      </div>
      <h2 className="section-title">{module.data.title}</h2>
      <p className="context-body">{module.data.body}</p>
    </div>
  );
};
