CREATE TABLE goals (

    id SERIAL PRIMARY KEY,

    user_id INTEGER NOT NULL,

    goal_name VARCHAR(100) NOT NULL,

    target_amount NUMERIC(12,2) NOT NULL,

    current_amount NUMERIC(12,2) DEFAULT 0,

    target_date DATE,

    status VARCHAR(20)
        DEFAULT 'Active',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
    REFERENCES users(id)
    ON DELETE CASCADE

);