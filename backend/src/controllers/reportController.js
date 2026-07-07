const pool = require("../config/db");


const getMonthlyReport = async (req, res) => {

    try {

        const userId = req.user.id;


        const reports = await pool.query(

            `
        SELECT
            DATE_TRUNC('month', transaction_date) AS month,

            SUM(
              CASE WHEN type='Income'
              THEN amount ELSE 0 END
            ) AS totalIncome,

            SUM(
              CASE WHEN type='Expense'
              THEN amount ELSE 0 END
            ) AS totalExpense

        FROM transactions

        WHERE user_id=$1

        GROUP BY month

        ORDER BY month DESC
        `,

            [userId]

        );


        const categories = await pool.query(

            `
        SELECT
            category,
            SUM(amount) AS total

        FROM transactions

        WHERE user_id=$1

        AND type='Expense'

        GROUP BY category

        ORDER BY total DESC
        `,

            [userId]

        );


        const finalReports =
            reports.rows.map(r => {


                const income =
                    Number(r.totalincome);


                const expense =
                    Number(r.totalexpense);


                const savings =
                    income - expense;


                const savingsRate =
                    income > 0
                        ?
                        Math.round(
                            (savings / income) * 100
                        )
                        :
                        0;


                return {

                    id: r.month,

                    month: r.month,


                    // 👇 frontend expected names
                    totalIncome: income,

                    totalExpense: expense,

                    savings: savings,


                    healthScore:
                        Math.min(
                            100,
                            savingsRate
                        ),


                    categoryWiseExpense:
                        categories.rows

                };


            });


        res.json({

            reports: finalReports

        });


    }
    catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error"

        });

    }

};

// Yearly

const getYearlyReport = async (req, res) => {

    try {

        const userId = req.user.id;

        const result = await pool.query(

            `SELECT
                DATE_TRUNC('month', transaction_date) AS month,

                SUM(CASE WHEN type='Income' THEN amount ELSE 0 END) AS income,

                SUM(CASE WHEN type='Expense' THEN amount ELSE 0 END) AS expense

             FROM transactions

             WHERE user_id = $1

             GROUP BY month

             ORDER BY month`,

            [userId]

        );

        if (result.rows.length === 0) {

            return res.json({

                report: []

            });

        }

        res.status(200).json({

            report: result.rows

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error"

        });

    }

};

module.exports = {

    getMonthlyReport,

    getYearlyReport

};