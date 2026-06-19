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
  const [hiddenModuleIds, setHiddenModuleIds] = useState<Record<string, boolean>>({});
  const [stripHyphens, setStripHyphens] = useState<boolean>(false);
  const [dropVowels, setDropVowels] = useState<boolean>(false);

  const { title, description, lesson_json } = lessonData;
  const { modules, vocab } = lesson_json;

  const toggleModuleVisibility = (id: string) => {
    setHiddenModuleIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="worksheet-container">
      <WorksheetHeader
        title={title}
        description={description}
        mode={mode}
        setMode={setMode}
        stripHyphens={stripHyphens}
        setStripHyphens={setStripHyphens}
        dropVowels={dropVowels}
        setDropVowels={setDropVowels}
      />

      <main className="worksheet-body">
        {modules.map((module, idx) => {
          const isHidden = !!hiddenModuleIds[module.id];
          const onToggle = () => toggleModuleVisibility(module.id);

          switch (module.type) {
            case 'context':
              return (
                <ContextModuleView
                  key={module.id}
                  module={module}
                  index={idx}
                  isHidden={isHidden}
                  onToggleVisibility={onToggle}
                />
              );
            case 'conversation':
              return (
                <ConversationModuleView
                  key={module.id}
                  module={module}
                  mode={mode}
                  vocabList={vocab}
                  isHidden={isHidden}
                  onToggleVisibility={onToggle}
                  stripHyphens={stripHyphens}
                  dropVowels={dropVowels}
                />
              );
            case 'match':
              return (
                <MatchModuleView
                  key={module.id}
                  module={module}
                  mode={mode}
                  vocabList={vocab}
                  isHidden={isHidden}
                  onToggleVisibility={onToggle}
                  stripHyphens={stripHyphens}
                  dropVowels={dropVowels}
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
