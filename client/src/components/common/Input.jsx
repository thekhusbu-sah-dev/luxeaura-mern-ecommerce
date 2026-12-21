import { useState } from 'react';

const Input = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  error = '',
  required = false,
  autoComplete,
  as = 'input',
  rows = 4,
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="form-field">
      {label && (
        <label htmlFor={name}>
          {label}
          {required && <span style={{ color: '#ff3366', marginLeft: 4 }}>*</span>}
        </label>
      )}
      <div className="form-input-wrap">
        {as === 'textarea' ? (
          <textarea
            id={name}
            name={name}
            rows={rows}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className={`form-control ${error ? 'has-error' : ''}`}
            {...rest}
          />
        ) : (
          <input
            id={name}
            name={name}
            type={inputType}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            autoComplete={autoComplete}
            className={`form-control ${error ? 'has-error' : ''}`}
            style={isPassword ? { paddingRight: 44 } : undefined}
            {...rest}
          />
        )}
        {isPassword && (
          <button
            type="button"
            className="form-input-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} />
          </button>
        )}
      </div>
      {error && <span className="form-error-text">{error}</span>}
    </div>
  );
};

export default Input;
