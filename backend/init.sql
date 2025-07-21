-- Initialize the loan application database

-- Set timezone to Asia/Bangkok (UTC+7) as required by project
SET timezone = 'Asia/Bangkok';

-- Create loans table to store loan applications
CREATE TABLE IF NOT EXISTS loans (
    -- id SERIAL PRIMARY KEY,
    application_id VARCHAR(255) PRIMARY KEY NOT NULL,
    full_name VARCHAR(255) NOT NULL DEFAULT '',
    monthly_income DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    loan_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    loan_purpose VARCHAR(255) NOT NULL DEFAULT '',
    age INTEGER NOT NULL DEFAULT 0,
    phone_number VARCHAR(10) NOT NULL DEFAULT '',
    email VARCHAR(255) NOT NULL DEFAULT '',
    eligible BOOLEAN NOT NULL DEFAULT FALSE,
    reason TEXT NOT NULL DEFAULT '',
    timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    -- created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    -- updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index on application_id for faster lookups
-- CREATE INDEX IF NOT EXISTS idx_loans_application_id ON loans(application_id);

-- Create index on email for faster lookups
-- CREATE INDEX IF NOT EXISTS idx_loans_email ON loans(email);

-- Insert some sample data (optional - for testing)
INSERT INTO loans (
    application_id, full_name, monthly_income, loan_amount,
    loan_purpose, age, phone_number, email, eligible, reason
) VALUES (
    '0dc5154e-7aee-4991-a867-c3dc8061634a',
    'John Doe',
    50000.00,
    200000.00,
    'Home Purchase',
    35,
    '0812345678',
    'john.doe@example.com',
    true,
    'Application approved based on income and credit criteria'
);
