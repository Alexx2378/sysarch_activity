import sqlite3

# 1. Connect to a database (it will create the file if it doesn't exist)
conn = sqlite3.connect('db.sqlite3')

# 2. Create a cursor to execute SQL commands
cursor = conn.cursor()

# 3. Create a table for users
cursor.execute("""
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    idNumber TEXT UNIQUE NOT NULL,
    lastName TEXT,
    firstName TEXT,
    middleName TEXT,
    course TEXT,
    courseLevel TEXT,
    email TEXT,
    address TEXT,
    password TEXT NOT NULL
)
""")

# 4. Save changes and close connection
conn.commit()
conn.close()

print("Database and table created successfully!")