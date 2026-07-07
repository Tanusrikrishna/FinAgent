const pool = require("../config/db");

const createTransaction = async (req, res) => {

    try {

        const userId = req.user.id;

        const {
            type,
            category,
            amount,
            description,
            transaction_date
            
        } = req.body;

        // Validation
        const validTypes = ["Income", "Expense"];

        if (
            !type ||
            !category ||
            !amount ||
            !transaction_date
        ) {

            return res.status(400).json({

                message: "Please fill all required fields"

            });

        }
        if (!validTypes.includes(type)) {
            return res.status(400).json({
                message: "Transaction type must be Income or Expense"
            });
        }

        const result = await pool.query(

            `INSERT INTO transactions
            (
                user_id,
                type,
                category,
                amount,
                description,
                transaction_date
            )

            VALUES($1,$2,$3,$4,$5,$6)

            RETURNING *`,

            [

                userId,

                type,

                category,

                amount,

                description,

                transaction_date

            ]

        );

        res.status(201).json({

            message: "Transaction Added Successfully",

            transaction: result.rows[0]

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error"

        });

    }

};

const getTransactions = async (req, res) => {

    try {

        const userId = req.user.id;

        const result = await pool.query(

            `SELECT *
             FROM transactions
             WHERE user_id = $1
             ORDER BY transaction_date DESC`,

            [userId]

        );

        res.status(200).json({

            count: result.rows.length,

            transactions: result.rows

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error"

        });

    }

};

const getTransaction = async (req, res) => {

    try {

        const userId = req.user.id;

        const { id } = req.params;

        const result = await pool.query(

            `SELECT *
             FROM transactions
             WHERE id=$1
             AND user_id=$2`,

            [id, userId]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({

                message: "Transaction Not Found"

            });

        }

        res.status(200).json(result.rows[0]);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error"

        });

    }

};

const updateTransaction = async (req, res) => {

    try {

        const userId = req.user.id;

        const { id } = req.params;

        const {

            type,
            category,
            amount,
            description,
            transaction_date

        } = req.body;

        const result = await pool.query(

            `UPDATE transactions

            SET

            type=$1,

            category=$2,

            amount=$3,

            description=$4,

            transaction_date=$5,

            updated_at=CURRENT_TIMESTAMP

            WHERE id=$6
            AND user_id=$7

            RETURNING *`,

            [

                type,

                category,

                amount,

                description,

                transaction_date,

                id,

                userId

            ]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({

                message: "Transaction Not Found"

            });

        }

        res.status(200).json({

            message: "Transaction Updated",

            transaction: result.rows[0]

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error"

        });

    }

};


const deleteTransaction = async (req, res) => {

    try {

        const userId = req.user.id;

        const { id } = req.params;

        const result = await pool.query(

            `DELETE FROM transactions

            WHERE id=$1

            AND user_id=$2

            RETURNING *`,

            [

                id,

                userId

            ]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({

                message: "Transaction Not Found"

            });

        }

        res.status(200).json({

            message: "Transaction Deleted"

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error"

        });

    }

};

module.exports = {

    createTransaction,

    getTransactions,

    getTransaction,

    updateTransaction,

    deleteTransaction

};