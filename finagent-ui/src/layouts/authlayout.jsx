import { LayoutDashboard, Sparkles, Target } from 'lucide-react';
import './authlayout.css';

const FEATURES = [
  { icon: LayoutDashboard, label: 'Smart dashboard & analytics' },
  { icon: Sparkles, label: 'AI coach powered by Gemini' },
  { icon: Target, label: 'Goal planner & scenario simulator' },
];

/**
 * AuthLayout
 * Shared shell for Login / Register / Forgot Password.
 * Left: brand panel with the animated ledger growth-line (signature element).
 * Right: the page-specific form, passed in as children.
 */
function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="auth">
      <aside className="auth__brand">
        <div className="auth__brand-top">
          <span className="auth__mark">FA</span>
          <div>
            <h1 className="auth__wordmark">FinAgent</h1>
            <p className="auth__eyebrow">AI-powered personal finance</p>
          </div>
        </div>

        <div className="auth__chart" aria-hidden="true">
          <svg viewBox="0 0 360 180" className="ledger-svg">
            <defs>
              <linearGradient id="ledgerGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(201,162,75,0.32)" />
                <stop offset="100%" stopColor="rgba(201,162,75,0)" />
              </linearGradient>
            </defs>
            <g className="ledger-grid">
              {[0, 1, 2, 3, 4].map((i) => (
                <line key={i} x1="0" y1={36 * i} x2="360" y2={36 * i} />
              ))}
            </g>
            <path
              className="ledger-line"
              d="M0,150 L45,132 L90,140 L135,96 L180,104 L225,58 L270,66 L315,24 L360,30"
              fill="none"
            />
            <path
              className="ledger-fill"
              d="M0,150 L45,132 L90,140 L135,96 L180,104 L225,58 L270,66 L315,24 L360,30 L360,180 L0,180 Z"
            />
            <circle className="ledger-dot" cx="360" cy="30" r="5" />
          </svg>
          <span className="ledger-stat">+18.6% saved this quarter</span>
        </div>

        <ul className="auth__features">
          {FEATURES.map(({ icon: Icon, label }) => (
            <li key={label}>
              <Icon size={16} strokeWidth={1.75} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </aside>

      <main className="auth__panel">
        <div className="auth__card">
          <div className="auth__card-head">
            <h2>{title}</h2>
            {subtitle && <p className="auth__subtitle">{subtitle}</p>}
          </div>

          {children}

          {footer && <div className="auth__footer">{footer}</div>}
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;
