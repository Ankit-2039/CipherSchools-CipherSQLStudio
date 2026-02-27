import React from 'react';
import './HintPanel.scss';

function HintPanel({ hint, loading }) {
  return (
    <div className="hint-panel">
      <h3 className="hint-panel__title">💡 Hint</h3>
      <div className="hint-panel__content">
        {loading && (
          <p className="hint-panel__status">Getting hint from AI...</p>
        )}
        {!loading && !hint && (
          <p className="hint-panel__status">
            Click "Get Hint" if you're stuck. The AI will guide you without giving away the answer.
          </p>
        )}
        {!loading && hint && (
          <div className="hint-panel__hint">
            <p>{hint}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default HintPanel;