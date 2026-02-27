import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import AssignmentCard from '../../components/AssignmentCard/AssignmentCard';
import Spinner from '../../components/Spinner/Spinner';
import { getAllAssignments } from '../../services/assignmentService';
import './Home.scss';

function Home() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const data = await getAllAssignments();
        setAssignments(data.data);
      } catch (err) {
        setError('Failed to load assignments. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };

    fetchAssignments();
  }, []);

  return (
    <div className="home">
      <Navbar />
      <div className="home__container">
        <div className="home__header">
          <h1 className="home__title">SQL Assignments</h1>
          <p className="home__subtitle">
            Practice SQL queries with real-time execution and intelligent hints
          </p>
        </div>

        {loading && <Spinner text="Loading assignments..." />}

        {error && (
          <div className="home__status home__status--error">{error}</div>
        )}

        <div className="home__grid">
          {assignments.map((assignment) => (
            <AssignmentCard key={assignment._id} assignment={assignment} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;