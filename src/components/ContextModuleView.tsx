import React from 'react';
import type { ContextModule } from '../types/lesson';

interface ContextModuleViewProps {
  module: ContextModule;
  index: number;
}

export const ContextModuleView: React.FC<ContextModuleViewProps> = ({
  module,
}) => {
  return (
    <div className="module-section context-section">
      <h2 className="section-title">{module.data.title}</h2>
      <p className="context-body">{module.data.body}</p>
    </div>
  );
};
