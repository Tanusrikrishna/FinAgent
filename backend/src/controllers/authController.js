const bcrypt = require("bcrypt");
const pool = require("../config/db");
const generateToken = require("../utils/generateToken");
// Register User
const registerUser = async (req, res) => {

    try {

        const { full_name, email, password } = req.body;

        // Validation
        if (!full_name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

        // Check if email already exists
        const existingUser = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if (existingUser.rows.length > 0) {
            return res.status(400).json({
                message: "User already exists",
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        
        const result = await pool.query(
            `INSERT INTO users
            (full_name,email,password_hash)
            VALUES($1,$2,$3)
            RETURNING id,full_name,email`,
            [full_name, email, hashedPassword]
        );


        const user = result.rows[0];


        // Generate JWT
        const token = generateToken(user.id);


        res.status(201).json({

            message: "User Registered Successfully",

            token,

            user

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error",
        });

    }

};

// Login User
const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and Password are required"
            });
        }

        // Find User
        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: "User doesn't exist with that email"
            });
        }


        const user = result.rows[0];

        // Compare Password
        const isMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        // Generate JWT
        const token = generateToken(user.id);

        res.status(200).json({
            message: "Login Successful",
            token,
            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email
            }
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }
};

module.exports = {
    registerUser,
    loginUser
};