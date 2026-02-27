import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import SQLEditor from '../../components/SQLEditor/SQLEditor';
import ResultsPanel from '../../components/ResultsPanel/ResultsPanel';
import HintPanel from '../../components/HintPanel/HintPanel';
import SampleDataViewer from '../../components/SampleDataViewer/SampleDataViewer';
import Spinner from '../../components/Spinner/Spinner';
import { getAssignmentById } from '../../services/assignmentService';
import { executeQuery } from '../../services/queryService';
import { getHint } from '../../services/hintService';
import './AttemptPage.scss';

function AttemptPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [assignment, setAssignment]     = useState(null);
  const [results, setResults]           = useState(null);
  const [queryError, setQueryError]     = useState(null);
  const [hint, setHint]                 = useState(null);
  const [queryLoading, setQueryLoading] = useState(false);
  const [hintLoading, setHintLoading]   = useState(false);
  const [pageLoading, setPageLoading]   = useState(true);

  useEffect(() => {
    const fetchAssignment = async () => {
      try {
        const data = await getAssignmentById(id);
        setAssignment(data.data);
      } catch (err) {
        console.error('Failed to load assignment:', err);
      } finally {
        setPageLoading(false);
      }
    };

    fetchAssignment();
  }, [id]);

  const handleRunQuery = async (query) => {
    setQueryLoading(true);
    setQueryError(null);
    setResults(null);

    try {
      const data = await executeQuery(query);
      setResults(data);
    } catch (err) {
      const message = err.response?.data?.message || 'Query execution failed';
      setQueryError(message);
    } finally {
      setQueryLoading(false);
    }
  };

  const handleGetHint = async (query) => {
    setHintLoading(true);
    setHint(null);
    try {
      const data = await getHint(id, query);
      setHint(data.hint);
    } catch (err) {
      setHint('Could not get hint at this time. Please try again.');
    } finally {
      setHintLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="attempt-page">
        <Navbar />
        <Spinner text="Loading assignment..." />
      </div>
    );
  }

  return (
    <div className="attempt-page">
      <Navbar />

      <div className="attempt-page__container">

        {/* Top row - Question + Sample Data */}
        <div className="attempt-page__top">

          {/* Question Panel */}
          <div className="attempt-page__question">
            <div className="attempt-page__panel-header">
              <button
                className="attempt-page__back"
                onClick={() => navigate('/')}
              >
                ← Back
              </button>
              <span className={`attempt-page__difficulty attempt-page__difficulty--${assignment?.difficulty.toLowerCase()}`}>
                {assignment?.difficulty}
              </span>
            </div>
            <h2 className="attempt-page__title">{assignment?.title}</h2>
            <p className="attempt-page__question-text">{assignment?.question}</p>
          </div>

          {/* Sample Data Viewer */}
          <div className="attempt-page__sample">
            {assignment && (
              <SampleDataViewer tables={assignment.tables} />
            )}
          </div>
        </div>

        {/* SQL Editor */}
        <div className="attempt-page__editor">
          <SQLEditor
            onRunQuery={handleRunQuery}
            onGetHint={handleGetHint}
            loading={queryLoading}
            hintLoading={hintLoading}
          />
        </div>

        {/* Bottom row - Results + Hint */}
        <div className="attempt-page__bottom">
          <ResultsPanel
            results={results}
            error={queryError}
            loading={queryLoading}
          />
          <HintPanel
            hint={hint}
            loading={hintLoading}
          />
        </div>

      </div>
    </div>
  );
}

export default AttemptPage;