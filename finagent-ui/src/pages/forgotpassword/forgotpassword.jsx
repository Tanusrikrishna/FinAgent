import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2 } from 'lucide-react';
import AuthLayout from '../../layouts/authlayout';
import InputField from '../../components/inputfield';
import PrimaryButton from '../../components/primarybutton';
import { validateEmail } from '../../utils/validators';
import { requestPasswordReset } from '../../services/authservice';
import './forgotpassword.css';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const nextError = validateEmail(email);
    setError(nextError);
    if (nextError) return;

    setLoading(true);
    try {
      await requestPasswordReset({ email });
      setSent(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter the email linked to your account and we'll send a reset link."
      footer={
        <span>
          Remembered it? <Link to="/login">Back to log in</Link>
        </span>
      }
    >
      {sent ? (
        <div className="fp__success">
          <CheckCircle2 size={22} />
          <div>
            <p className="fp__success-title">Check your inbox</p>
            <p className="fp__success-text">
              We sent a reset link to <strong>{email}</strong>. It expires in 15 minutes.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <InputField
            label="Email address"
            icon={Mail}
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
            autoComplete="email"
          />
          <PrimaryButton type="submit" loading={loading}>
            Send reset link
          </PrimaryButton>
        </form>
      )}
    </AuthLayout>
  );
}

export default ForgotPassword;
