// Mock data layer standing in for the FastAPI Transaction / Goal / Investment /
// Analytics services described in the architecture doc. Everything here is
// persisted to localStorage so data survives a refresh, acting as a stand-in
// "database" until the real backend is wired up — every function still
// returns a Promise so pages already handle loading states correctly once
// real HTTP calls (axios) are swapped in. Replace the body of each function
// with the matching axios call and delete the localStorage read/write.
import api from "./api";

const FAKE_LATENCY = 300;
const delay = (value) => new Promise((resolve) => setTimeout(() => resolve(value), FAKE_LATENCY));

const KEYS = {
  transactions: 'finagent_transactions',
  goals: 'finagent_goals',
  categories: 'finagent_categories',
  onboarding: 'finagent_onboarding',
};

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage unavailable (private browsing etc.) — fail silently, in-memory state still works
  }
}

const DEFAULT_TRANSACTIONS = [
  { id: 't1', date: '2026-07-01', category: 'Salary', description: 'Monthly salary', amount: 5200, type: 'income' },
  { id: 't2', date: '2026-07-01', category: 'Rent', description: 'Apartment rent', amount: 1450, type: 'expense' },
  { id: 't3', date: '2026-07-02', category: 'Groceries', description: 'Whole Foods', amount: 96.4, type: 'expense' },
  { id: 't4', date: '2026-07-02', category: 'Transport', description: 'Fuel', amount: 42, type: 'expense' },
  { id: 't5', date: '2026-07-03', category: 'Freelance', description: 'Design contract', amount: 600, type: 'income' },
  { id: 't6', date: '2026-07-03', category: 'Dining', description: 'Dinner with friends', amount: 58.2, type: 'expense' },
  { id: 't7', date: '2026-07-04', category: 'Utilities', description: 'Electricity bill', amount: 74.9, type: 'expense' },
];

const DEFAULT_CATEGORIES = ['Salary', 'Rent', 'Groceries', 'Transport', 'Dining'];


const REPORTS = [
  { id: 'r1', month: 'June', year: 2026, healthScore: 78, summary: 'Spending stayed within budget across every category. Savings rate improved to 24%, driven mainly by lower dining spend.' },
  { id: 'r2', month: 'May', year: 2026, healthScore: 71, summary: 'Utilities spiked due to seasonal usage. Recommended trimming discretionary dining budget by 10% next month.' },
  { id: 'r3', month: 'April', year: 2026, healthScore: 74, summary: 'Freelance income added a healthy buffer. Emergency fund crossed the 50% milestone this month.' },
];

const COACH_SEED = [
  { id: 'm1', role: 'assistant', text: "Hi, I'm your FinAgent coach. Ask me anything about your spending, goals, or how to reach them faster." },
];

// --- Transactions ---

export async function getTransactions() {

  const response = await api.get(
    "/transactions"
  );


  return response.data.transactions.map((tx) => ({

    id: tx.id,

    type: tx.type.toLowerCase(),

    category: tx.category,

    amount: Number(tx.amount),

    description: tx.description,

    date: tx.transaction_date

  }));

}

export async function addTransaction(tx) {


  const payload = {

    type:
      tx.type === "income"
        ? "Income"
        : "Expense",

    category: tx.category,

    amount: tx.amount,

    description: tx.description,

    transaction_date: tx.date

  };


  const response = await api.post(
    "/transactions",
    payload
  );


  const saved = response.data.transaction;


  return {

    id: saved.id,

    type: saved.type.toLowerCase(),

    category: saved.category,

    amount: Number(saved.amount),

    description: saved.description,

    date: saved.transaction_date

  };


}
export async function updateTransaction(id, tx) {


  const payload = {

    type:
      tx.type === "income"
        ? "Income"
        : "Expense",

    category: tx.category,

    amount: tx.amount,

    description: tx.description,

    transaction_date: tx.date

  };


  const response = await api.put(
    `/transactions/${id}`,
    payload
  );


  const updated = response.data.transaction;


  return {

    id: updated.id,

    type: updated.type.toLowerCase(),

    category: updated.category,

    amount: Number(updated.amount),

    description: updated.description,

    date: updated.transaction_date

  };


}


export async function deleteTransaction(id) {

  const response = await api.delete(
    `/transactions/${id}`
  );

  return response.data;

}
export async function getSummary() {


  const response = await api.get(
    "/reports/monthly"
  );


  const reports =
    response.data.reports;


  if (!reports || reports.length === 0) {

    return {

      balance: 0,
      income: 0,
      expense: 0,
      savingsRate: 0,
      healthScore: 0

    };

  }


  const current =
    reports[0];


  const income =
    Number(current.totalIncome);


  const expense =
    Number(current.totalExpense);


  const savings =
    income - expense;


  return {

    balance: savings,

    income,

    expense,

    savingsRate:
      income > 0
        ?
        Math.round(
          (savings / income) * 100
        )
        :
        0,


    healthScore:
      income > 0
        ?
        Math.min(
          100,
          Math.round(
            (savings / income) * 100
          )
        )
        :
        0

  };


}

// --- Categories (dropdown grows as people add custom ones) ---

export async function getCategories() {
  return delay(readStore(KEYS.categories, DEFAULT_CATEGORIES));
}

export async function addCategory(name) {
  const list = readStore(KEYS.categories, DEFAULT_CATEGORIES);
  if (!list.includes(name)) {
    const next = [...list, name];
    writeStore(KEYS.categories, next);
    return delay(next);
  }
  return delay(list);
}

export async function getCategoryTotals() {


  const response =
    await api.get(
      "/reports/monthly"
    );


  console.log(
    "FULL REPORT RESPONSE",
    response.data
  );


  const reports =
    response.data.reports;


  if (
    !reports ||
    reports.length === 0
  ) {

    return [];

  }


  const current =
    reports[0];


  const categories =
    current.categoryWiseExpense ||
    current.categories ||
    [];


  return categories.map(
    c => ({

      category:
        c.category,


      amount:
        Number(
          c.total ||
          c.amount
        )

    })
  );


}
export async function getMonthlyTrend() {


  const response = await api.get(
    "/reports/yearly"
  );


  const backendData = response.data.report;


  const months = [];


  for (let i = 11; i >= 0; i--) {


    const date = new Date();

    date.setMonth(
      date.getMonth() - i
    );


    const monthName = date.toLocaleString(
      "default",
      {
        month: "short"
      }
    );


    const found = backendData.find(
      item =>

        new Date(item.month)
          .toLocaleString(
            "default",
            { month: "short" }
          )
        === monthName

    );


    months.push({

      month: monthName,


      income: found
        ? Number(found.income)
        : 0,


      expense: found
        ? Number(found.expense)
        : 0

    });


  }


  return months;


}

// --- Goals ---

export async function getGoals() {

  const response = await api.get(
    "/goals"
  );


  return response.data.goals.map((g) => ({

    id: g.id,

    name: g.goal_name,

    target: Number(g.target_amount),

    current: Number(g.current_amount),

    targetDate: g.target_date,

    status: g.status,

    type: g.goal_type

  }));

}



export async function addGoal(goal) {


  const payload = {

    goal_name: goal.name,

    goal_type: goal.type,

    target_amount: goal.target,

    current_amount: 0,

    target_date: goal.targetDate

  };


  const response = await api.post(
    "/goals",
    payload
  );


  const saved = response.data.goal;


  return {

    id: saved.id,

    name: saved.goal_name,

    target: Number(saved.target_amount),

    current: Number(saved.current_amount),

    targetDate: saved.target_date,

    status: saved.status,

    type: saved.goal_type

  };


}



export async function deleteGoal(id) {


  const response = await api.delete(
    `/goals/${id}`
  );


  return response.data;


}
export async function updateGoal(id, goal) {


  const payload = {

    goal_name: goal.name,

    goal_type: goal.type,

    target_amount: goal.target,

    current_amount: goal.current,

    target_date: goal.targetDate,

    status: goal.status || "Active"

  };


  const response = await api.put(
    `/goals/${id}`,
    payload
  );


  const saved = response.data.goal;


  return {

    id: saved.id,

    name: saved.goal_name,

    type: saved.goal_type,

    target: Number(saved.target_amount),

    current: Number(saved.current_amount),

    targetDate: saved.target_date,

    status: saved.status

  };

}

// --- Reports & coach (static demo content) ---

export async function getReports() {


  const response =
    await api.get(
      "/reports/monthly"
    );


  return response.data.reports.map(
    (r) => {


      const date =
        new Date(r.month);


      return {


        id: r.id,


        month:
          date.toLocaleString(
            "default",
            {
              month: "long"
            }
          ),


        year:
          date.getFullYear(),


        healthScore:
          r.healthScore,


        income:
          r.totalIncome,


        expense:
          r.totalExpense,


        savings:
          r.savings,


        summary:
          `You earned ₹${r.totalIncome} and spent ₹${r.totalExpense}. Your savings were ₹${r.savings}.`


      };


    });


}

export async function getChatHistory() {
  return delay(COACH_SEED);
}

export async function askCoach(message) {

  const res = await api.post(
    "/chat",
    {
      message: message
    }
  );


  return {

    id: Date.now(),

    role: "assistant",

    text: res.data.reply

  };

}
// --- Onboarding / profile ---


export async function completeOnboarding(payload) {


  const profileData = {

    age: payload.profile.age,

    occupation: payload.profile.occupation,

    monthly_income: payload.income.amount,

    salary_day: 1,

    country: payload.profile.country,

    currency: payload.profile.currency,

    risk_level: payload.risk.level,

    financial_experience: "Beginner"

  };


  const response = await api.post(
    "/profile",
    profileData
  );


  return response.data;

}

export async function getOnboardingProfile() {


  const response = await api.get(
    "/profile"
  );


  const data = response.data.profile || response.data;


  return {

    profile: {
      full_name: data.full_name,
      
      email: data.email,
      
      age: data.age,

      occupation: data.occupation,

      monthly_income: data.monthly_income,

      salary_day: data.salary_day,

      country: data.country,

      currency: data.currency,

      financial_experience: data.financial_experience,

      created_at: data.created_at,

      updated_at: data.updated_at,

    },


    risk: {

      level: data.risk_level

    }

  };

}

export async function updateOnboardingSection(section, data) {


  if (section === "profile") {


    await api.put(
      "/profile",
      {

        age: data.age,

        occupation: data.occupation,

        monthly_income: data.monthly_income,

        salary_day: data.salary_day,

        country: data.country,

        currency: data.currency,

        risk_level: data.risk_level,

        financial_experience: data.financial_experience



      }
    );


    return getOnboardingProfile();

  }


  if (section === "risk") {


    await api.put(
      "/profile",
      {

        risk_level: data.level

      }
    );


    return getOnboardingProfile();

  }


}