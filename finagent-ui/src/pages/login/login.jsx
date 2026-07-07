import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail } from 'lucide-react';
import AuthLayout from '../../layouts/authlayout';
import InputField from '../../components/inputfield';
import PasswordField from '../../components/passwordfield';
import PrimaryButton from '../../components/primarybutton';
import { validateEmail, validatePassword } from '../../utils/validators';
import { login } from '../../services/authservice';
import './login.css';

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {
      email: validateEmail(form.email),
      password: validatePassword(form.password),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setServerError('');
    setLoading(true);
    try {
      await login(form);
      navigate('/dashboard');
    } catch (err) {
      setServerError('Could not log in. Check your credentials and try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to see where your money stands today."
      footer={
        <span>
          Don't have an account? <Link to="/register">Create one</Link>
        </span>
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        <InputField
          label="Email address"
          icon={Mail}
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={update('email')}
          error={errors.email}
          autoComplete="email"
        />
        <PasswordField
          placeholder="Enter password"
          value={form.password}
          onChange={update('password')}
          error={errors.password}
          autoComplete="current-password"
        />

        <div className="login__row">
          <label className="login__remember">
            <input type="checkbox" checked={form.remember} onChange={update('remember')} />
            Remember me
          </label>
          <Link to="/forgot-password" className="login__forgot">
            Forgot password?
          </Link>
        </div>

        {serverError && <p className="login__server-error">{serverError}</p>}

        <PrimaryButton type="submit" loading={loading}>
          Log in
        </PrimaryButton>
      </form>
    </AuthLayout>
  );
}

export default Login;
