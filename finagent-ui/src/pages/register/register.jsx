import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail } from 'lucide-react';
import AuthLayout from '../../layouts/authlayout';
import InputField from '../../components/inputfield';
import PasswordField from '../../components/passwordfield';
import PrimaryButton from '../../components/primarybutton';
import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
} from '../../utils/validators';
import { register } from '../../services/authservice';
import './register.css';

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agree: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirmPassword: validateConfirmPassword(form.password, form.confirmPassword),
      agree: form.agree ? '' : 'You must accept the terms to continue',
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setServerError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/onboarding');
    } catch (err) {
      setServerError('Could not create your account. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Set up FinAgent in minutes and start tracking your money."
      footer={
        <span>
          Already have an account? <Link to="/login">Log in</Link>
        </span>
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        <InputField
          label="Full name"
          icon={User}
          placeholder="Jordan Lee"
          value={form.name}
          onChange={update('name')}
          error={errors.name}
          autoComplete="name"
        />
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
          placeholder="Create a password"
          value={form.password}
          onChange={update('password')}
          error={errors.password}
          autoComplete="new-password"
        />
        <PasswordField
          label="Confirm password"
          placeholder="Re-enter password"
          value={form.confirmPassword}
          onChange={update('confirmPassword')}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        <label className="register__terms">
          <input type="checkbox" checked={form.agree} onChange={update('agree')} />
          <span>
            I agree to the <a href="#terms">Terms of Service</a> and{' '}
            <a href="#privacy">Privacy Policy</a>
          </span>
        </label>
        {errors.agree && <p className="register__terms-error">{errors.agree}</p>}

        {serverError && <p className="register__server-error">{serverError}</p>}

        <PrimaryButton type="submit" loading={loading}>
          Create account
        </PrimaryButton>
      </form>
    </AuthLayout>
  );
}

export default Register;
