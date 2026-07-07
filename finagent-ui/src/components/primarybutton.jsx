import { Loader2 } from 'lucide-react';
import './primarybutton.css';

/**
 * PrimaryButton
 * Props:
 *  - loading: boolean, shows spinner + disables button
 *  - variant: 'solid' (default) | 'ghost'
 *  - ...rest passed to <button>
 */
function PrimaryButton({ children, loading = false, variant = 'solid', ...rest }) {
  return (
    <button
      className={`btn-primary btn-primary--${variant}`}
      disabled={loading || rest.disabled}
      {...rest}
    >
      {loading ? <Loader2 className="btn-primary__spinner" size={18} /> : children}
    </button>
  );
}

export default PrimaryButton;
