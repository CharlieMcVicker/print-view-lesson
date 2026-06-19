import { useState } from 'react';
import lessonDataRaw from './sample-lesson.json';
import type { LessonFile } from './types/lesson';
import { WorksheetHeader } from './components/WorksheetHeader';
import { ContextModuleView } from './components/ContextModuleView';
import { ConversationModuleView } from './components/ConversationModuleView';
import { MatchModuleView } from './components/MatchModuleView';

const lessonData = lessonDataRaw as unknown as LessonFile;

function App() {
  const [mode, setMode] = useState<'worksheet' | 'key'>('worksheet');

  const { title, description, lesson_json } = lessonData;
  const { modules, vocab } = lesson_json;

  return (
    <div className="worksheet-container">
      <WorksheetHeader
        title={title}
        description={description}
        mode={mode}
        setMode={setMode}
      />

      <main className="worksheet-body">
        {modules.map((module, idx) => {
          switch (module.type) {
            case 'context':
              return (
                <ContextModuleView
                  key={module.id}
                  module={module}
                  index={idx}
                />
              );
            case 'conversation':
              return (
                <ConversationModuleView
                  key={module.id}
                  module={module}
                  mode={mode}
                  vocabList={vocab}
                />
              );
            case 'match':
              return (
                <MatchModuleView
                  key={module.id}
                  module={module}
                  mode={mode}
                  vocabList={vocab}
                />
              );
            default:
              return null;
          }
        })}
      </main>

      <footer className="worksheet-footer no-print" style={{ marginTop: '40px', padding: '20px 0', borderTop: '1px solid #dcdad5', textAlign: 'center', fontSize: '14px', color: '#6b7280' }}>
        <p>Cherokee Worksheet Generator • Built with Vite & React</p>
      </footer>
    </div>
  );
}

export default App;
