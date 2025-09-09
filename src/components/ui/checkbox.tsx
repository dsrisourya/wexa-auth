import React from 'react';
import './checkbox.css';

interface CheckboxProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
  disabled?: boolean;
}

const Checkbox: React.FC<CheckboxProps> = ({ 
  checked = false, 
  onCheckedChange, 
  className = '', 
  disabled = false 
}) => {
  return (
    <label className={`checkbox-container ${disabled ? 'disabled' : ''} ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onCheckedChange?.(e.target.checked)}
        disabled={disabled}
        className="checkbox-input"
      />
      <span className="checkbox-mark">
        {checked && <span className="checkbox-check">✓</span>}
      </span>
    </label>
  );
};

export default Checkbox;
