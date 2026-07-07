CREATE TABLE profiles (

    id SERIAL PRIMARY KEY,

    user_id INTEGER UNIQUE NOT NULL,

    age INTEGER,

    occupation VARCHAR(100),

    monthly_income NUMERIC(12,2),

    salary_day INTEGER CHECK (salary_day BETWEEN 1 AND 31),

    country VARCHAR(100),

    currency VARCHAR(20),

    risk_level VARCHAR(30),

    financial_experience VARCHAR(30),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
    REFERENCES users(id)
    ON DELETE CASCADE

);