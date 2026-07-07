import './inputfield.css';

/**
 * InputField
 * Reusable labeled text input with icon slot and inline error state.
 *
 * Props:
 *  - label: string
 *  - icon: lucide-react icon component
 *  - error: string | undefined
 *  - ...rest: passed straight to <input>
 */
function InputField({ label, icon: Icon, error, id, ...rest }) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="field">
      {label && (
        <label htmlFor={inputId} className="field__label">
          {label}
        </label>
      )}
      <div className={`field__control ${error ? 'field__control--error' : ''}`}>
        {Icon && <Icon className="field__icon" size={18} strokeWidth={1.75} />}
        <input id={inputId} className="field__input" {...rest} />
      </div>
      {error && <span className="field__error">{error}</span>}
    </div>
  );
}

export default InputField;
