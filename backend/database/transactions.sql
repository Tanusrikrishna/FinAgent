CREATE TABLE transactions (

    id SERIAL PRIMARY KEY,

    user_id INTEGER NOT NULL,

    type VARCHAR(20) NOT NULL
        CHECK (type IN ('Income', 'Expense')),

    category VARCHAR(50) NOT NULL,

    amount NUMERIC(12,2) NOT NULL
        CHECK (amount > 0),

    description TEXT,

    transaction_date DATE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
    REFERENCES users(id)
    ON DELETE CASCADE

);