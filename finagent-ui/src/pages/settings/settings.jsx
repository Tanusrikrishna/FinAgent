import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';
import Card from '../../components/card';
import SelectField from '../../components/selectfield';
import PrimaryButton from '../../components/primarybutton';
import { logout } from '../../services/authservice';
import { CURRENCIES, getCurrency, setCurrency } from '../../utils/formatters';
import './settings.css';

function readFlag(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : raw === 'true';
  } catch {
    return fallback;
  }
}

function writeFlag(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // ignore
  }
}

function Settings() {
  const navigate = useNavigate();
  const [currency, setCurrencyState] = useState(getCurrency());
  const [emailAlerts, setEmailAlerts] = useState(() => readFlag('finagent_pref_email_alerts', true));
  const [monthlyReports, setMonthlyReports] = useState(() => readFlag('finagent_pref_monthly_reports', true));
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setCurrency(currency);
    writeFlag('finagent_pref_email_alerts', emailAlerts);
    writeFlag('finagent_pref_monthly_reports', monthlyReports);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function handleDeleteAccount() {
    const confirmed = window.confirm(
      'This will permanently delete your account and all local data. Continue?',
    );
    if (!confirmed) return;
    localStorage.clear();
    logout();
    navigate('/login');
  }

  return (
    <div className="settings">
      <div className="settings__header">
        <h1>Settings</h1>
        <p>Manage your currency, notifications, and account.</p>
      </div>

      <div className="settings__grid">
        <Card title="Preferences">
          <SelectField
            label="Currency"
            value={currency}
            onChange={(e) => setCurrencyState(e.target.value)}
            options={CURRENCIES}
          />
          <p className="settings__hint">
            <RefreshCw size={12} /> Applies next time you open a page — no restart needed.
          </p>

          <div className="settings__toggle-row">
            <div>
              <p className="settings__toggle-label">Email alerts</p>
              <p className="settings__toggle-sub">Get notified about unusual spending.</p>
            </div>
            <label className="settings__switch">
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
              />
              <span />
            </label>
          </div>

          <div className="settings__toggle-row">
            <div>
              <p className="settings__toggle-label">Monthly report emails</p>
              <p className="settings__toggle-sub">Receive your AI report as a PDF each month.</p>
            </div>
            <label className="settings__switch">
              <input
                type="checkbox"
                checked={monthlyReports}
                onChange={(e) => setMonthlyReports(e.target.checked)}
              />
              <span />
            </label>
          </div>

          <PrimaryButton type="button" onClick={handleSave}>
            {saved ? 'Saved' : 'Save changes'}
          </PrimaryButton>
        </Card>

        <Card title="Security">
          <p className="settings__security-copy">
            Update your password from the reset flow used at login.
          </p>
          <Link to="/forgot-password" className="settings__link-btn">
            Change password
          </Link>
        </Card>

        <Card title="Danger zone" className="settings__danger">
          <p className="settings__danger-copy">
            Deleting your account removes all locally stored data — transactions, goals, and profile
            details — and cannot be undone.
          </p>
          <button type="button" className="settings__danger-btn" onClick={handleDeleteAccount}>
            Delete account
          </button>
        </Card>
      </div>
    </div>
  );
}

export default Settings;
