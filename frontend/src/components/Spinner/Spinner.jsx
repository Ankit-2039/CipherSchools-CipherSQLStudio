import React from 'react';
import './Spinner.scss';

function Spinner({ text = 'Loading...' }) {
  return (
    <div className="spinner">
      <div className="spinner__circle"></div>
      <p className="spinner__text">{text}</p>
    </div>
  );
}

export default Spinner;