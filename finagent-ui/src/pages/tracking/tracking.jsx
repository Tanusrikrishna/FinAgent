import { useEffect, useState } from 'react';
import { Upload, Plus, Pencil, Trash2, X } from 'lucide-react';
import Card from '../../components/card';
import InputField from '../../components/inputfield';
import SelectField from '../../components/selectfield';
import PrimaryButton from '../../components/primarybutton';
import {
  getTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
  getCategories,
  addCategory,
} from '../../services/financeservice';
import { formatCurrency, formatDate } from '../../utils/formatters';
import './tracking.css';

const OTHER_VALUE = '__other__';
const emptyForm = { type: 'expense', category: '', description: '', amount: '', date: '' };

function Tracking() {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [fileName, setFileName] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [showCustom, setShowCustom] = useState(false);
  const [editingId, setEditingId] = useState(null);
  useEffect(() => {
    getTransactions().then(setTransactions);
    getCategories().then((list) => {
      setCategories(list);
      setForm((f) => ({ ...f, category: f.category || list[0] || '' }));
    });
  }, []);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  function handleCategoryChange(e) {
    const value = e.target.value;
    if (value === OTHER_VALUE) {
      setShowCustom(true);
      return;
    }
    setShowCustom(false);
    setForm((f) => ({ ...f, category: value }));
  }

  async function handleAddCustomCategory() {
    const name = customCategory.trim();
    if (!name) return;
    const updated = await addCategory(name);
    setCategories(updated);
    setForm((f) => ({ ...f, category: name }));
    setCustomCategory('');
    setShowCustom(false);
  }
  function handleEdit(transaction) {


    setEditingId(transaction.id);


    setForm({

      type: transaction.type,

      category: transaction.category,

      description: transaction.description,

      amount: transaction.amount,

      date: transaction.date.slice(0, 10)

    });


  }
  async function handleDelete(id) {


    const confirmDelete =
      window.confirm(
        "Delete this transaction?"
      );


    if (!confirmDelete)
      return;


    try {


      console.log("Deleting ID:", id);


      const result = await deleteTransaction(id);


      console.log(
        "DELETE RESPONSE:",
        result
      );


      setTransactions((list) =>

        list.filter((item) => item.id !== id)

      );


    }

    catch (error) {


      console.log(
        "DELETE ERROR:",
        error.response?.data || error.message
      );


    }


  }
  async function handleSubmit(e) {

    e.preventDefault();


    if (!form.category || !form.amount || !form.date)
      return;


    setSaving(true);


    try {


      if (editingId) {


        const updated = await updateTransaction(
          editingId,
          {
            ...form,
            amount: Number(form.amount)
          }
        );


        setTransactions((list) =>

          list.map((item) =>

            item.id === editingId
              ? updated
              : item

          )

        );


        setEditingId(null);


      }

      else {


        const record = await addTransaction({

          ...form,

          amount: Number(form.amount)

        });


        setTransactions((list) => [

          record,

          ...list

        ]);


      }


      setForm({

        ...emptyForm,

        category: form.category

      });



    }

    finally {

      setSaving(false);

    }

  }

  function handleFile(e) {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  }

  return (
    <div className="tracking">
      <div className="tracking__header">
        <h1>Daily tracking</h1>
        <p>Log income and expenses manually, or upload a bank statement.</p>
      </div>

      <div className="tracking__grid">
        <Card title="Add a transaction">
          <form onSubmit={handleSubmit}>
            <div className="tracking__type-toggle">
              <button
                type="button"
                className={form.type === 'expense' ? 'active' : ''}
                onClick={() => setForm((f) => ({ ...f, type: 'expense' }))}
              >
                Expense
              </button>
              <button
                type="button"
                className={form.type === 'income' ? 'active' : ''}
                onClick={() => setForm((f) => ({ ...f, type: 'income' }))}
              >
                Income
              </button>
            </div>

            <SelectField
              label="Category"
              value={showCustom ? OTHER_VALUE : form.category}
              onChange={handleCategoryChange}
              options={[...categories, { value: OTHER_VALUE, label: '+ Add other...' }]}
            />
            {showCustom && (
              <div className="tracking__custom-category">
                <input
                  className="tracking__custom-input"
                  placeholder="New category name"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  autoFocus
                />
                <button type="button" onClick={handleAddCustomCategory}>
                  Add
                </button>
              </div>
            )}
            <InputField
              label="Description"
              placeholder="Optional note"
              value={form.description}
              onChange={update('description')}
            />
            <div className="tracking__row">
              <InputField
                label="Amount"
                type="number"
                placeholder="0.00"
                value={form.amount}
                onChange={update('amount')}
              />
              <InputField label="Date" type="date" value={form.date} onChange={update('date')} />
            </div>

            <PrimaryButton type="submit" loading={saving}>

              <Plus size={16} />

              {editingId
                ? "Update transaction"
                : "Add transaction"
              }

            </PrimaryButton>
          </form>

          <div className="tracking__upload">
            <label htmlFor="csv-upload" className="tracking__upload-label">
              <Upload size={16} />
              {fileName || 'Upload bank CSV or statement'}
            </label>
            <input id="csv-upload" type="file" accept=".csv" onChange={handleFile} hidden />
          </div>
        </Card>

        <Card title="Recent transactions" className="tracking__list-card">
          <table className="tracking__table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Description</th>
                <th className="align-right">Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id}>
                  <td>{formatDate(t.date)}</td>
                  <td>{t.category}</td>
                  <td className="tracking__desc" title={t.description}>{t.description}</td>
                  <td className={`align-right ${t.type === 'income' ? 'positive' : 'negative'}`}>
                    {t.type === 'income' ? '+' : '-'}
                    {formatCurrency(t.amount)}
                  </td>
                  <td>

                    <button
                      className="tracking__action"
                      onClick={() => handleEdit(t)}
                    >
                      <Pencil size={15} />
                    </button>


                    <button
                      className="tracking__action delete"
                      onClick={() => handleDelete(t.id)}
                    >
                      <Trash2 size={15} />
                    </button>


                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}

export default Tracking;
