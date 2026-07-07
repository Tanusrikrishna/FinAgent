import { useEffect, useState } from 'react';
import { FileText, Download } from 'lucide-react';
import Card from '../../components/card';
import { getReports } from '../../services/financeservice';
import './reports.css';

function Reports() {
  const [reports, setReports] = useState([]);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    getReports().then((data) => {
      setReports(data);
      setActiveId(data[0]?.id);
    });
  }, []);

  const active = reports.find((r) => r.id === activeId);

  return (
    <div className="reports">
      <div className="reports__header">
        <h1>Monthly reports</h1>
        <p>AI-generated summaries of your spending, saving, and progress each month.</p>
      </div>

      <div className="reports__grid">
        <div className="reports__list">
          {reports.map((r) => (
            <button
              key={r.id}
              className={`reports__row ${activeId === r.id ? 'reports__row--active' : ''}`}
              onClick={() => setActiveId(r.id)}
              type="button"
            >
              <FileText size={16} strokeWidth={1.75} />
              <div>
                <p className="reports__row-title">
                  {r.month} {r.year}
                </p>
                <p className="reports__row-meta">Health score {r.healthScore}</p>
              </div>
            </button>
          ))}
        </div>

        {active && (
          <Card
            title={`${active.month} ${active.year} report`}
            action={
              <button className="reports__download" type="button">
                <Download size={14} /> PDF
              </button>
            }
          >
            <div className="reports__score">
              <span>Financial health score</span>
              <strong>{active.healthScore}/100</strong>
            </div>
            <div className="reports__numbers">


              <div>
                <span>Income</span>
                <strong>
                  ₹{active.income}
                </strong>
              </div>


              <div>
                <span>Expense</span>
                <strong>
                  ₹{active.expense}
                </strong>
              </div>


              <div>
                <span>Savings</span>
                <strong>
                  ₹{active.savings}
                </strong>
              </div>


            </div>


            <p className="reports__summary">
              {active.summary}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}

export default Reports;
