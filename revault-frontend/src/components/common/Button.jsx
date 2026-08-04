import React from 'react';

const Button = ({ children, ...props }) => {
  return (
    <button className="bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-75"
      {...props}>
      {children}
    </button>
  );
};

export default Button;
