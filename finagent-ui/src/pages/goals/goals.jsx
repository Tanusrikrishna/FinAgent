import { useEffect, useState } from 'react';
import { Plus, Target, Trash2, Pencil, PiggyBank } from 'lucide-react';
import Card from '../../components/card';
import InputField from '../../components/inputfield';
import PrimaryButton from '../../components/primarybutton';
import ProgressBar from '../../components/progressbar';
import { getGoals, addGoal, deleteGoal, updateGoal } from '../../services/financeservice';
import { formatCurrency, formatDate } from '../../utils/formatters';
import './goals.css';

const emptyForm = { name: '', type: '', target: '', targetDate: '' };

function Goals() {
  const [goals, setGoals] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [savingGoalId, setSavingGoalId] = useState(null);
  const [savingAmount, setSavingAmount] = useState("");
  // Scenario simulator inputs
  const [salaryChange, setSalaryChange] = useState(0);
  const [extraSavings, setExtraSavings] = useState(200);

  useEffect(() => {
    getGoals().then(setGoals);
  }, []);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e) {

    e.preventDefault();


    if (!form.name || !form.target || !form.targetDate)
      return;


    setSaving(true);


    try {


      if (editingId) {


        const updated = await updateGoal(
          editingId,
          {
            ...form,
            target: Number(form.target),
            current: Number(form.current || 0)
          }
        );


        setGoals(list =>

          list.map(g =>

            g.id === editingId
              ? updated
              : g

          )

        );


        setEditingId(null);


      } else {


        const record = await addGoal({

          ...form,

          target: Number(form.target)

        });


        setGoals(g => [...g, record]);

      }


      setForm(emptyForm);



    } finally {


      setSaving(false);


    }


  }

  async function handleDelete(id) {
    setDeletingId(id);
    try {
      await deleteGoal(id);
      setGoals((list) => list.filter((g) => g.id !== id));
    } finally {
      setDeletingId(null);
    }
  }
  function handleEdit(goal) {


    setEditingId(goal.id);


    setForm({

      name: goal.name,

      type: goal.type,

      target: goal.target,

      current: goal.current,

      targetDate: goal.targetDate

    });


  }

  async function handleAddSavings(goal) {


    if (!savingAmount) return;


    const updated = await updateGoal(
      goal.id,
      {

        name: goal.name,

        type: goal.type,

        target: goal.target,

        current:
          Number(goal.current)
          +
          Number(savingAmount),

        targetDate: goal.targetDate

      }
    );


    setGoals(list =>

      list.map(g =>

        g.id === goal.id
          ? updated
          : g

      )

    );


    setSavingGoalId(null);

    setSavingAmount("");


  }

  const baseMonthlySavings = 900;
  const projectedMonthly = Math.max(
    50,
    Math.round(baseMonthlySavings * (1 + salaryChange / 100) + Number(extraSavings)),
  );

  return (
    <div className="goals">
      <div className="goals__header">
        <h1>Goals & scenario planner</h1>
        <p>Track your goals and simulate how changes affect the timeline.</p>
      </div>

      <div className="goals__grid">
        <Card title="Your goals">
          <div className="goals__list">
            {goals.map((g) => (
              <div key={g.id} className="goals__item">
                <div className="goals__item-top">
                  <div className="goals__item-icon">
                    <Target size={16} strokeWidth={1.75} />
                  </div>
                  <div className="goals__item-info">
                    <p className="goals__item-name">{g.name}</p>
                    <p className="goals__item-meta">
                      {g.type} · target {formatDate(g.targetDate)}
                    </p>
                  </div>
                  <span className="goals__item-amounts">
                    {formatCurrency(g.current)} / {formatCurrency(g.target)}
                  </span>

                  <div className="goals__actions">

                    <button
                      type="button"
                      className="goals__action"
                      title="Add savings"
                      onClick={() => setSavingGoalId(g.id)}
                    >
                      <PiggyBank size={15} />
                    </button>


                    <button
                      type="button"
                      className="goals__action"
                      title="Edit goal"
                      onClick={() => handleEdit(g)}
                    >
                      <Pencil size={15} />
                    </button>


                    <button
                      type="button"
                      className="goals__action goals__delete"
                      title="Delete goal"
                      aria-label={`Delete ${g.name}`}
                      onClick={() => handleDelete(g.id)}
                      disabled={deletingId === g.id}
                    >
                      <Trash2 size={15} strokeWidth={1.75} />
                    </button>

                  </div>
                  {savingGoalId === g.id && (

                    <div className="goals__saving-box">

                      <input
                        type="number"
                        placeholder="Amount saved"
                        value={savingAmount}
                        onChange={(e) => setSavingAmount(e.target.value)}
                      />


                      <button
                        onClick={() => handleAddSavings(g)}
                      >
                        Save
                      </button>

                    </div>

                  )}
                </div>
                <ProgressBar value={g.current} max={g.target} />
              </div>
            ))}
          </div>
        </Card>

        <Card title="Add a new goal">
          <form onSubmit={handleSubmit}>
            <InputField
              label="Goal name"
              placeholder="Down payment, wedding..."
              value={form.name}
              onChange={update('name')}
            />
            <InputField
              label="Category"
              placeholder="Savings, travel, purchase"
              value={form.type}
              onChange={update('type')}
            />
            <InputField
              label="Target amount"
              type="number"
              placeholder="5000"
              value={form.target}
              onChange={update('target')}
            />
            <InputField
              label="Target date"
              type="date"
              value={form.targetDate}
              onChange={update('targetDate')}
            />
            <PrimaryButton type="submit" loading={saving}>
              <Plus size={16} /> Add goal
            </PrimaryButton>
          </form>
        </Card>

        <Card title="Scenario simulator" className="goals__span2">
          <p className="goals__sim-copy">
            Adjust income and savings assumptions to see how your monthly savings capacity changes.
          </p>
          <div className="goals__sliders">
            <div className="goals__slider">
              <div className="goals__slider-head">
                <span>Salary change</span>
                <span>{salaryChange > 0 ? '+' : ''}{salaryChange}%</span>
              </div>
              <input
                type="range"
                min="-20"
                max="30"
                step="1"
                value={salaryChange}
                onChange={(e) => setSalaryChange(Number(e.target.value))}
              />
            </div>
            <div className="goals__slider">
              <div className="goals__slider-head">
                <span>Extra monthly savings</span>
                <span>{formatCurrency(extraSavings)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1000"
                step="25"
                value={extraSavings}
                onChange={(e) => setExtraSavings(Number(e.target.value))}
              />
            </div>
          </div>
          <div className="goals__sim-result">
            <span>Projected monthly savings</span>
            <strong>{formatCurrency(projectedMonthly)}</strong>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Goals;
