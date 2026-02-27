import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AssignmentCard.scss';

function AssignmentCard({ assignment }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/attempt/${assignment._id}`);
  };

  return (
    <div className="assignment-card" onClick={handleClick}>
      <div className="assignment-card__header">
        <h3 className="assignment-card__title">{assignment.title}</h3>
        <span className={`assignment-card__badge assignment-card__badge--${assignment.difficulty.toLowerCase()}`}>
          {assignment.difficulty}
        </span>
      </div>
      <p className="assignment-card__description">{assignment.description}</p>
      <div className="assignment-card__footer">
        <span className="assignment-card__tables">
          Tables: {assignment.tables.join(', ')}
        </span>
        <button className="assignment-card__btn">Attempt →</button>
      </div>
    </div>
  );
}

export default AssignmentCard;