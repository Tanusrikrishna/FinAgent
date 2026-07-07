const pool = require("../config/db");

const createProfile = async (req, res) => {

    try {

        const userId = req.user.id;

        const {

            age,
            occupation,
            monthly_income,
            salary_day,
            country,
            currency,
            risk_level,
            financial_experience

        } = req.body;

        // Check if profile already exists

        const existingProfile = await pool.query(

            "SELECT * FROM profiles WHERE user_id = $1",

            [userId]

        );

        if (existingProfile.rows.length > 0) {

            return res.status(400).json({

                message: "Profile already exists"

            });

        }

        // Insert Profile

        const result = await pool.query(

            `INSERT INTO profiles
            (
                user_id,
                age,
                occupation,
                monthly_income,
                salary_day,
                country,
                currency,
                risk_level,
                financial_experience
            )

            VALUES
            ($1,$2,$3,$4,$5,$6,$7,$8,$9)

            RETURNING *`,

            [

                userId,

                age,

                occupation,

                monthly_income,

                salary_day,

                country,

                currency,

                risk_level,

                financial_experience

            ]

        );

        res.status(201).json({

            message: "Profile Created Successfully",

            profile: result.rows[0]

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error"

        });

    }

};

const getProfile = async (req, res) => {

    try {

        const userId = req.user.id;

        const result = await pool.query(
            `
                SELECT 
                p.*,
                u.full_name,
                u.email
                FROM profiles p
                JOIN users u
                ON p.user_id = u.id
                WHERE p.user_id = $1
            `,
            [userId]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({

                message: "Profile Not Found"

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

const updateProfile = async (req, res) => {

    try {

        const userId = req.user.id;

        const {

            age,
            occupation,
            monthly_income,
            salary_day,
            country,
            currency,
            risk_level,
            financial_experience

        } = req.body;

        const result = await pool.query(

            `UPDATE profiles

            SET

            age=$1,

            occupation=$2,

            monthly_income=$3,

            salary_day=$4,

            country=$5,

            currency=$6,

            risk_level=$7,

            financial_experience=$8,

            updated_at=CURRENT_TIMESTAMP

            WHERE user_id=$9

            RETURNING *`,

            [

                age,

                occupation,

                monthly_income,

                salary_day,

                country,

                currency,

                risk_level,

                financial_experience,

                userId

            ]

        );

        res.status(200).json({

            message: "Profile Updated Successfully",

            profile: result.rows[0]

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

    createProfile,

    getProfile,

    updateProfile

};