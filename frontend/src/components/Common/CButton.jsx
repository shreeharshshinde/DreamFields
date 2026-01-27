import React from 'react';
import { useNavigate } from 'react-router-dom';

const CButton = ({ text, link, color, ...props }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(link);
  };

  return (
    <button
      onClick={handleClick}
      className={`${color ? 'btn-primary' : 'btn-secondary'} rounded-2xl`}
      {...props}
    >
      {text}
    </button>
  );
};

export default CButton;
