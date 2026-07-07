import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Wallet, TrendingUp, TrendingDown, PiggyBank, ArrowRight } from 'lucide-react';
import Card from '../../components/card';
import StatCard from '../../components/statcard';
import ProgressBar from '../../components/progressbar';
import {
  getSummary,
  getCategoryTotals,
  getMonthlyTrend,
  getGoals,
} from '../../services/financeservice';
import { formatCurrency, formatDate } from '../../utils/formatters';
import './dashboard.css';

const CATEGORY_COLORS = ['#c9a24b', '#7fa98e', '#8a97c9', '#c98a6b', '#b0a6d9', '#9fb0a6'];

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [categories, setCategories] = useState([]);
  const [trend, setTrend] = useState([]);
  const [goals, setGoals] = useState([]);

  useEffect(() => {

    getSummary()
      .then(data => {
        console.log("SUMMARY", data);
        setSummary(data);
      });


    getCategoryTotals()
      .then(data => {
        console.log("CATEGORY", data);
        setCategories(data);
      });


    getMonthlyTrend()
      .then(data => {
        console.log("TREND", data);
        setTrend(data);
      });


    getGoals()
      .then(setGoals);


  }, []);

  const maxTrend = Math.max(...trend.map((t) => Math.max(t.income, t.expense)), 1);
  const categoryTotal = categories.reduce((s, c) => s + c.amount, 0) || 1;

  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <div>
          <h1>Dashboard</h1>
          <p>Here's where your money stands today.</p>
        </div>
        <Link to="/tracking" className="dashboard__cta">
          Log a transaction <ArrowRight size={15} />
        </Link>
      </div>

      {summary && (
        <div className="dashboard__stats">
          <StatCard label="Total balance" value={formatCurrency(summary.balance)} icon={Wallet} />
          <StatCard
            label="Income (mtd)"
            value={formatCurrency(summary.income)}
            icon={TrendingUp}
          />
          <StatCard
            label="Expenses (mtd)"
            value={formatCurrency(summary.expense)}
            icon={TrendingDown}
          />
          <StatCard
            label="Savings rate"
            value={`${summary.savingsRate}%`}
            icon={PiggyBank}
          />
        </div>
      )}

      <div className="dashboard__grid">
        <Card title="Income vs expenses" className="dashboard__span2">
          <div className="trend-chart-wrapper">
            <div className="trend-chart">
            {trend.map((t) => (
              <div key={t.month} className="trend-chart__col">
                <div className="trend-chart__bars">
                  <div
                    className={
                      t.income === 0
                        ? "trend-chart__bar trend-chart__bar--empty"
                        : "trend-chart__bar trend-chart__bar--income"
                    }
                    style={{
                      height:
                        t.income === 0
                          ? "90%"
                          : `${(t.income / maxTrend) * 100}%`
                    }}
                    title={`Income ${formatCurrency(t.income)}`}
                  />


                  <div
                    className={
                      t.expense === 0
                        ? "trend-chart__bar trend-chart__bar--empty"
                        : "trend-chart__bar trend-chart__bar--expense"
                    }
                    style={{
                      height:
                        t.expense === 0
                          ? "70%"
                          : `${(t.expense / maxTrend) * 100}%`
                    }}
                    title={`Expense ${formatCurrency(t.expense)}`}
                  />
                </div>
                <span className="trend-chart__label">{t.month}</span>
              </div>
            ))}
            </div>
          </div>
          <div className="trend-chart__legend">
            <span><i className="dot dot--gold" /> Income</span>
            <span><i className="dot dot--sage" /> Expense</span>
          </div>
        </Card>

        <Card title="Financial health score">
          <div className="health-score">
            <svg viewBox="0 0 140 80" className="health-score__gauge">
              <path d="M10,75 A60,60 0 0,1 130,75" fill="none" stroke="var(--panel-light)" strokeWidth="12" strokeLinecap="round" />
              <path
                d="M10,75 A60,60 0 0,1 130,75"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray="188"
                strokeDashoffset={188 - (188 * (summary?.healthScore || 0)) / 100}
              />
            </svg>
            <div className="health-score__value">{summary?.healthScore || 0}</div>
            <p className="health-score__note">

              {
                summary?.healthScore >= 80
                  ? "Excellent financial position"

                  : summary?.healthScore >= 60
                    ? "Healthy but can improve"

                    : "Needs spending control"
              }

            </p>
          </div>
        </Card>

        <Card title="Spending by category" className="dashboard__span2">
          <div className="category-bars">
            {categories.map((c, i) => (
              <div key={c.category} className="category-bars__row">
                <span className="category-bars__label">{c.category}</span>
                <div className="category-bars__track">
                  <div
                    className="category-bars__fill"
                    style={{
                      width: `${(c.amount / categoryTotal) * 100}%`,
                      background: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
                    }}
                  />
                </div>
                <span className="category-bars__amount">{formatCurrency(c.amount)}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card
          title="Goals in progress"
          action={
            <Link to="/goals" className="dashboard__link">
              View all
            </Link>
          }
        >
          <div className="goal-list">
            {goals.slice(0, 3).map((g) => (
              <div key={g.id} className="goal-list__item">
                <div className="goal-list__top">
                  <span>{g.name}</span>
                  <span className="goal-list__amounts">
                    {formatCurrency(g.current)} / {formatCurrency(g.target)}
                  </span>
                </div>
                <ProgressBar value={g.current} max={g.target} />
                <span className="goal-list__date">Target {formatDate(g.targetDate)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Dashboard;
