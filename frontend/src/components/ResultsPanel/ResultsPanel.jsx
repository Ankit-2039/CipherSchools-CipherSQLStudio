import React from 'react';
import formatValue from '../../utils/formatDate';
import './ResultsPanel.scss';

function ResultsPanel({ results, error, loading }) {
  return (
    <div className="results-panel">
      <h3 className="results-panel__title">
        Results
        {results && (
          <span className="results-panel__count">
            {results.rowCount} row(s)
          </span>
        )}
      </h3>

      <div className="results-panel__content">
        {loading && (
          <p className="results-panel__status">Executing query...</p>
        )}

        {error && !loading && (
          <div className="results-panel__error">
            <span>❌ Error:</span> {error}
          </div>
        )}

        {!loading && !error && !results && (
          <p className="results-panel__status">
            Run a query to see results here
          </p>
        )}

        {!loading && !error && results && (
          <div className="results-panel__table-wrapper">
            <table className="results-panel__table">
              <thead>
                <tr>
                  {results.fields.map((field) => (
                    <th key={field}>{field}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {results.rows.map((row, i) => (
                  <tr key={i}>
                    {results.fields.map((field) => (
                      <td key={field}>{String(formatValue(row[field]))}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResultsPanel;