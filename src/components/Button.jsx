import React from 'react';

const Button = ({ btnName, className }) => {
  return (
    <button className={`py-3.75 px-6.25 bg-btnClr rounded-[10px] text-white ${className}`}>
      {btnName}
    </button>
  );
};

export default Button;