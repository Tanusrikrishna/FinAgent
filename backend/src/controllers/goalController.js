const pool = require("../config/db");

const createGoal = async (req, res) => {

    try {

        const userId = req.user.id;

        const {

            goal_name,
            goal_type,
            target_amount,
            current_amount,
            target_date,
            status

        } = req.body;

        if (!goal_name || !goal_type|| !target_amount || !target_date) {

            return res.status(400).json({

                message: "Goal Name and Target Amount are required"

            });

        }

        const result = await pool.query(

            `INSERT INTO goals
            (
                user_id,
                goal_name,
                goal_type,
                target_amount,
                current_amount,
                target_date,
                status
            )

            VALUES($1,$2,$3,$4,$5,$6,$7)

            RETURNING *`,

            [

                userId,
                goal_name,
                goal_type,
                target_amount,
                current_amount || 0,
                target_date,
                status || "Active"

            ]

        );

        res.status(201).json({

            message: "Goal Created Successfully",

            goal: result.rows[0]

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error"

        });

    }

};

const getGoals = async (req, res) => {

    try {

        const userId = req.user.id;

        const result = await pool.query(

            `SELECT *

             FROM goals

             WHERE user_id=$1

             ORDER BY created_at DESC`,

            [userId]

        );

        res.status(200).json({

            count: result.rows.length,

            goals: result.rows

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error"

        });

    }

};

const getGoal = async (req, res) => {

    try {

        const userId = req.user.id;

        const { id } = req.params;

        const result = await pool.query(

            `SELECT *

             FROM goals

             WHERE id=$1

             AND user_id=$2`,

            [id, userId]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({

                message: "Goal Not Found"

            });

        }

        res.status(200).json(result.rows[0]);

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error"

        });

    }

};

const updateGoal = async (req, res) => {

    try {

        const userId = req.user.id;

        const { id } = req.params;

        const {

            goal_name,
            target_amount,
            current_amount,
            target_date,
            status

        } = req.body;

        const result = await pool.query(

            `UPDATE goals

            SET

            goal_name=$1,

            target_amount=$2,

            current_amount=$3,

            target_date=$4,

            status=$5,

            updated_at=CURRENT_TIMESTAMP

            WHERE id=$6

            AND user_id=$7

            RETURNING *`,

            [

                goal_name,

                target_amount,

                current_amount,

                target_date,

                status,

                id,

                userId

            ]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({

                message: "Goal Not Found"

            });

        }

        res.status(200).json({

            message: "Goal Updated Successfully",

            goal: result.rows[0]

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error"

        });

    }

};

const deleteGoal = async (req, res) => {

    try {

        const userId = req.user.id;

        const { id } = req.params;

        const result = await pool.query(

            `DELETE FROM goals

             WHERE id=$1

             AND user_id=$2

             RETURNING *`,

            [id, userId]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({

                message: "Goal Not Found"

            });

        }

        res.status(200).json({

            message: "Goal Deleted Successfully"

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

    createGoal,

    getGoals,

    getGoal,

    updateGoal,

    deleteGoal

};