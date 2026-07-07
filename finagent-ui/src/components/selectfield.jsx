import { ChevronDown } from 'lucide-react';
import './selectfield.css';

/**
 * SelectField
 * Native <select> styled to match InputField. Pass `options` as an array of
 * strings, or {value, label} objects.
 *
 * Props: label, options, error, ...rest (passed to <select>)
 */
function SelectField({ label, options = [], error, id, ...rest }) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="field">
      {label && (
        <label htmlFor={selectId} className="field__label">
          {label}
        </label>
      )}
      <div className={`field__control select__control ${error ? 'field__control--error' : ''}`}>
        <select id={selectId} className="field__input select__input" {...rest}>
          {options.map((opt) => {
            const value = typeof opt === 'string' ? opt : opt.value;
            const text = typeof opt === 'string' ? opt : opt.label;
            return (
              <option key={value} value={value}>
                {text}
              </option>
            );
          })}
        </select>
        <ChevronDown className="field__icon select__chevron" size={16} strokeWidth={1.75} />
      </div>
      {error && <span className="field__error">{error}</span>}
    </div>
  );
}

export default SelectField;
