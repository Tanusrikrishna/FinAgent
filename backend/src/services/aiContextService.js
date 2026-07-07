const pool = require("../config/db");

const getUserFinancialContext = async (userId) => {

    // ==========================
    // User Profile
    // ==========================

    const profileResult = await pool.query(

        `SELECT *
         FROM profiles
         WHERE user_id = $1`,

        [userId]

    );

    // ==========================
    // Total Income
    // ==========================

    const incomeResult = await pool.query(

        `SELECT
        COALESCE(SUM(amount),0) AS total_income

        FROM transactions

        WHERE user_id=$1

        AND type='Income'`,

        [userId]

    );

    // ==========================
    // Total Expense
    // ==========================

    const expenseResult = await pool.query(

        `SELECT
        COALESCE(SUM(amount),0) AS total_expense

        FROM transactions

        WHERE user_id=$1

        AND type='Expense'`,

        [userId]

    );

    // ==========================
    // Recent Transactions
    // ==========================

    const transactionResult = await pool.query(

        `SELECT *

        FROM transactions

        WHERE user_id=$1

        ORDER BY transaction_date DESC

        LIMIT 5`,

        [userId]

    );

    // ==========================
    // Goals
    // ==========================

    const goalResult = await pool.query(

        `SELECT *

        FROM goals

        WHERE user_id=$1`,

        [userId]

    );

    const totalIncome =
        Number(incomeResult.rows[0].total_income);

    const totalExpense =
        Number(expenseResult.rows[0].total_expense);

    const currentBalance =
        totalIncome - totalExpense;

    return {

        profile:

            profileResult.rows[0] || {},

        summary: {

            totalIncome,

            totalExpense,

            currentBalance

        },

        recentTransactions:

            transactionResult.rows,

        goals:

            goalResult.rows

    };

};

module.exports = {

    getUserFinancialContext

};