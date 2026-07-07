import { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';
import './passwordfield.css';

/**
 * PasswordField
 * Same visual language as InputField, plus a show/hide toggle.
 *
 * Props: label, error, ...rest (passed to <input>)
 */
function PasswordField({ label = 'Password', error, id, ...rest }) {
  const [visible, setVisible] = useState(false);
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="field">
      <label htmlFor={inputId} className="field__label">
        {label}
      </label>
      <div className={`field__control ${error ? 'field__control--error' : ''}`}>
        <Lock className="field__icon" size={18} strokeWidth={1.75} />
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          className="field__input"
          {...rest}
        />
        <button
          type="button"
          className="pw-toggle"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <EyeOff size={18} strokeWidth={1.75} /> : <Eye size={18} strokeWidth={1.75} />}
        </button>
      </div>
      {error && <span className="field__error">{error}</span>}
    </div>
  );
}

export default PasswordField;
