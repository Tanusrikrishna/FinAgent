const pool = require("../config/db");

const getDashboard = async (req, res) => {
    try {

        const userId = req.user.id;

        const profileResult = await pool.query(
            `SELECT *
             FROM profiles
             WHERE user_id = $1`,
            [userId]
        );

        const incomeResult = await pool.query(
            `SELECT COALESCE(SUM(amount),0) AS total_income
             FROM transactions
             WHERE user_id = $1
             AND type = 'Income'`,
            [userId]
        );


        const expenseResult = await pool.query(
            `SELECT COALESCE(SUM(amount),0) AS total_expense
             FROM transactions
             WHERE user_id = $1
             AND type = 'Expense'`,
            [userId]
        );


        const goalsResult = await pool.query(
            `SELECT *
             FROM goals
             WHERE user_id = $1
             ORDER BY created_at DESC`,
            [userId]
        );

        const transactionResult = await pool.query(
            `SELECT *
             FROM transactions
             WHERE user_id = $1
             ORDER BY transaction_date DESC
             LIMIT 5`,
            [userId]
        );


        const totalIncome = Number(incomeResult.rows[0].total_income);

        const totalExpense = Number(expenseResult.rows[0].total_expense);

        const currentBalance = totalIncome - totalExpense;


        res.status(200).json({

            profile: profileResult.rows[0] || null,

            summary: {

                totalIncome,

                totalExpense,

                currentBalance

            },

            goals: goalsResult.rows,

            recentTransactions: transactionResult.rows

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error"

        });

    }
};

module.exports = {
    getDashboard
};