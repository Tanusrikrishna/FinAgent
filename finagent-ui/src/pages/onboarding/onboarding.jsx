import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Banknote,
  Receipt,
  PiggyBank,
  Landmark,
  LineChart,
  Target,
  ShieldAlert,
  Check,
} from 'lucide-react';
import InputField from '../../components/inputfield';
import PrimaryButton from '../../components/primarybutton';
import { completeOnboarding } from '../../services/financeservice';
import './onboarding.css';

const STEPS = [
  { key: 'profile', label: 'Profile', icon: User },
  { key: 'income', label: 'Income', icon: Banknote },
  { key: 'expenses', label: 'Expenses', icon: Receipt },
  { key: 'savings', label: 'Savings', icon: PiggyBank },
  { key: 'loans', label: 'Loans', icon: Landmark },
  { key: 'investments', label: 'Investments', icon: LineChart },
  { key: 'goals', label: 'Goals', icon: Target },
  { key: 'risk', label: 'Risk profile', icon: ShieldAlert },
];

const RISK_LEVELS = ['Low', 'Medium', 'High'];

const initialForm = {
  profile: { age: '', occupation: '', country: '', currency: 'INR' },
  income: { source: '', amount: '', isRecurring: true },
  expenses: { category: '', amount: '', paymentMode: 'Card' },
  savings: { type: 'Emergency', amount: '' },
  loans: { loanType: '', amount: '', interestRate: '', emi: '' },
  investments: { investmentType: '', currentValue: '', purchaseValue: '' },
  goals: { goalType: '', targetAmount: '', targetDate: '' },
  risk: { level: 'Medium' },
};

function Onboarding() {
  const navigate = useNavigate();
  const [stepIndex, setStepIndex] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const step = STEPS[stepIndex];
  const isLast = stepIndex === STEPS.length - 1;

  function updateStep(key, field, value) {
    setForm((f) => ({ ...f, [key]: { ...f[key], [field]: value } }));
  }

  async function handleNext() {
    if (!isLast) {
      setStepIndex((i) => i + 1);
      return;
    }
    setSubmitting(true);
    try {
      await completeOnboarding(form);
      navigate('/dashboard');
    } finally {
      setSubmitting(false);
    }
  }

  function handleBack() {
    if (stepIndex > 0) setStepIndex((i) => i - 1);
  }

  return (
    <div className="onboarding">
      <div className="onboarding__rail">
        <div className="onboarding__brand">
          <span className="onboarding__mark">FA</span>
          <span>FinAgent setup</span>
        </div>
        <ol className="onboarding__steps">
          {STEPS.map(({ key, label, icon: Icon }, i) => (
            <li
              key={key}
              className={`onboarding__step ${i === stepIndex ? 'onboarding__step--active' : ''} ${
                i < stepIndex ? 'onboarding__step--done' : ''
              }`}
            >
              <span className="onboarding__step-icon">
                {i < stepIndex ? <Check size={14} /> : <Icon size={14} strokeWidth={1.75} />}
              </span>
              {label}
            </li>
          ))}
        </ol>
      </div>

      <div className="onboarding__panel">
        <div className="onboarding__card">
          <p className="onboarding__eyebrow">
            Step {stepIndex + 1} of {STEPS.length}
          </p>
          <h2 className="onboarding__title">{step.label}</h2>

          {step.key === 'profile' && (
            <div className="onboarding__grid">
              <InputField
                label="Age"
                type="number"
                placeholder="28"
                value={form.profile.age}
                onChange={(e) => updateStep('profile', 'age', e.target.value)}
              />
              <InputField
                label="Occupation"
                placeholder="Software engineer"
                value={form.profile.occupation}
                onChange={(e) => updateStep('profile', 'occupation', e.target.value)}
              />
              <InputField
                label="Country"
                placeholder="India"
                value={form.profile.country}
                onChange={(e) => updateStep('profile', 'country', e.target.value)}
              />
              <InputField
                label="Currency"
                placeholder="INR"
                value={form.profile.currency}
                onChange={(e) => updateStep('profile', 'currency', e.target.value)}
              />
            </div>
          )}

          {step.key === 'income' && (
            <div className="onboarding__grid">
              <InputField
                label="Income source"
                placeholder="Salary, freelance, etc."
                value={form.income.source}
                onChange={(e) => updateStep('income', 'source', e.target.value)}
              />
              <InputField
                label="Monthly amount"
                type="number"
                placeholder="5000"
                value={form.income.amount}
                onChange={(e) => updateStep('income', 'amount', e.target.value)}
              />
            </div>
          )}

          {step.key === 'expenses' && (
            <div className="onboarding__grid">
              <InputField
                label="Main expense category"
                placeholder="Rent, groceries, etc."
                value={form.expenses.category}
                onChange={(e) => updateStep('expenses', 'category', e.target.value)}
              />
              <InputField
                label="Average monthly amount"
                type="number"
                placeholder="1800"
                value={form.expenses.amount}
                onChange={(e) => updateStep('expenses', 'amount', e.target.value)}
              />
            </div>
          )}

          {step.key === 'savings' && (
            <div className="onboarding__grid">
              <InputField
                label="Savings type"
                placeholder="Emergency, cash, bank"
                value={form.savings.type}
                onChange={(e) => updateStep('savings', 'type', e.target.value)}
              />
              <InputField
                label="Current amount saved"
                type="number"
                placeholder="9200"
                value={form.savings.amount}
                onChange={(e) => updateStep('savings', 'amount', e.target.value)}
              />
            </div>
          )}

          {step.key === 'loans' && (
            <div className="onboarding__grid">
              <InputField
                label="Loan type"
                placeholder="Student, auto, mortgage"
                value={form.loans.loanType}
                onChange={(e) => updateStep('loans', 'loanType', e.target.value)}
              />
              <InputField
                label="Remaining amount"
                type="number"
                placeholder="12000"
                value={form.loans.amount}
                onChange={(e) => updateStep('loans', 'amount', e.target.value)}
              />
              <InputField
                label="Interest rate (%)"
                type="number"
                placeholder="5.5"
                value={form.loans.interestRate}
                onChange={(e) => updateStep('loans', 'interestRate', e.target.value)}
              />
              <InputField
                label="Monthly EMI"
                type="number"
                placeholder="320"
                value={form.loans.emi}
                onChange={(e) => updateStep('loans', 'emi', e.target.value)}
              />
              <p className="onboarding__skip">No loans? Leave this blank and continue.</p>
            </div>
          )}

          {step.key === 'investments' && (
            <div className="onboarding__grid">
              <InputField
                label="Investment type"
                placeholder="Index fund, stocks, crypto"
                value={form.investments.investmentType}
                onChange={(e) => updateStep('investments', 'investmentType', e.target.value)}
              />
              <InputField
                label="Current value"
                type="number"
                placeholder="6400"
                value={form.investments.currentValue}
                onChange={(e) => updateStep('investments', 'currentValue', e.target.value)}
              />
              <InputField
                label="Purchase value"
                type="number"
                placeholder="5000"
                value={form.investments.purchaseValue}
                onChange={(e) => updateStep('investments', 'purchaseValue', e.target.value)}
              />
            </div>
          )}

          {step.key === 'goals' && (
            <div className="onboarding__grid">
              <InputField
                label="Goal type"
                placeholder="Emergency fund, trip, house"
                value={form.goals.goalType}
                onChange={(e) => updateStep('goals', 'goalType', e.target.value)}
              />
              <InputField
                label="Target amount"
                type="number"
                placeholder="15000"
                value={form.goals.targetAmount}
                onChange={(e) => updateStep('goals', 'targetAmount', e.target.value)}
              />
              <InputField
                label="Target date"
                type="date"
                value={form.goals.targetDate}
                onChange={(e) => updateStep('goals', 'targetDate', e.target.value)}
              />
            </div>
          )}

          {step.key === 'risk' && (
            <div className="onboarding__risk">
              <p className="onboarding__risk-copy">
                This helps your AI coach tailor recommendations and scenario simulations to your comfort level.
              </p>
              <div className="onboarding__risk-options">
                {RISK_LEVELS.map((level) => (
                  <button
                    key={level}
                    type="button"
                    className={`onboarding__risk-pill ${
                      form.risk.level === level ? 'onboarding__risk-pill--active' : ''
                    }`}
                    onClick={() => updateStep('risk', 'level', level)}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="onboarding__actions">
            <PrimaryButton variant="ghost" type="button" onClick={handleBack} disabled={stepIndex === 0}>
              Back
            </PrimaryButton>
            <PrimaryButton type="button" onClick={handleNext} loading={submitting}>
              {isLast ? 'Finish setup' : 'Continue'}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Onboarding;
