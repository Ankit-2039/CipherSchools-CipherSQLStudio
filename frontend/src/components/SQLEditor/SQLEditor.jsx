import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import './SQLEditor.scss';

function SQLEditor({ onRunQuery, onGetHint, loading, hintLoading }) {
  const [query, setQuery] = useState('SELECT * FROM employees;');

  const handleRun = () => {
    onRunQuery(query);
  };

  const handleHint = () => {
    onGetHint(query);
  };

  return (
    <div className="sql-editor">
      <div className="sql-editor__toolbar">
        <span className="sql-editor__label">SQL Editor</span>
        <div className="sql-editor__actions">
          <button
            className="sql-editor__btn sql-editor__btn--hint"
            onClick={handleHint}
            disabled={hintLoading}
          >
            {hintLoading ? 'Getting hint...' : '💡 Get Hint'}
          </button>
          <button
            className="sql-editor__btn sql-editor__btn--run"
            onClick={handleRun}
            disabled={loading}
          >
            {loading ? 'Running...' : '▶ Run Query'}
          </button>
        </div>
      </div>

      <Editor
        height="250px"
        language="sql"
        theme="vs-dark"
        value={query}
        onChange={(value) => setQuery(value)}
        options={{
          minimap:       { enabled: false },
          fontSize:      14,
          lineNumbers:   'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
        }}
      />
    </div>
  );
}

export default SQLEditor;