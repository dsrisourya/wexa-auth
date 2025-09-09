import React, { useState } from 'react';
import './password-input.css';

interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({ 
  error, 
  className = '', 
  ...props 
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="password-input-container">
      <div className="password-input-wrapper">
        <input
          type={showPassword ? 'text' : 'password'}
          className={`password-input ${error ? 'password-input-error' : ''} ${className}`}
          {...props}
        />
        <button
          type="button"
          className="password-toggle"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? '👁️' : '👁️‍🗨️'}
        </button>
      </div>
      {error && (
        <span className="password-input-error-message">
          {error}
        </span>
      )}
    </div>
  );
};

export default PasswordInput;
