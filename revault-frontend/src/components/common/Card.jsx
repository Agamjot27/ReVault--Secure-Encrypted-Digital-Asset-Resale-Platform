import React from 'react';

const Card = ({ children, className = '', ...props }) => {
  return (
    <div className={`bg-gray-800 p-6 rounded-lg shadow-xl border border-gray-700 ${className}`}
      {...props}>
      {children}
    </div>
  );
};

export default Card;
