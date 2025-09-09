import React from 'react';
import './input.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labelClassName?: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({ 
  label, 
  labelClassName = '', 
  error, 
  className = '', 
  ...props 
}) => {
  return (
    <div className="input-container">
      {label && (
        <label className={`input-label ${labelClassName}`}>
          {label}
        </label>
      )}
      <input
        className={`input-field ${error ? 'input-error' : ''} ${className}`}
        {...props}
      />
      {error && (
        <span className="input-error-message">
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
