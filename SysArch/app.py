from flask import Flask, render_template, request, redirect, flash, url_for
import sqlite3
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = 'your_secret_key_here'  # Needed for flash messages

# HOME PAGE
@app.route('/')
def home():
    return render_template('index.html')


# REGISTER
@app.route('/register', methods=['POST'])
def register():
    data = request.form

    # Password confirmation check (optional)
    if data['password'] != data.get('confirmPassword', data['password']):
        flash("Passwords do not match!", "error")
        return redirect(url_for('home'))

    password_hash = generate_password_hash(data['password'])

    conn = sqlite3.connect('db.sqlite3')
    cursor = conn.cursor()

    try:
        cursor.execute("""
        INSERT INTO users 
        (idNumber, lastName, firstName, middleName, course, courseLevel, email, address, password)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            data['idNumber'],
            data['lastName'],
            data['firstName'],
            data['middleName'],
            data['course'],
            data['courseLevel'],
            data['email'],
            data['address'],
            password_hash
        ))
        conn.commit()
        flash("Registration successful! You can now login.", "success")
    except sqlite3.IntegrityError:
        flash("ID Number already exists!", "error")
    finally:
        conn.close()

    return redirect(url_for('home'))


# LOGIN
@app.route('/login', methods=['POST'])
def login():
    data = request.form

    conn = sqlite3.connect('db.sqlite3')
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM users WHERE idNumber=?", (data['idNumber'],))
    user = cursor.fetchone()
    conn.close()

    if user and check_password_hash(user[9], data['password']):
        return redirect(url_for('dashboard', idNumber=user[1]))
    else:
        flash("Invalid ID Number or Password!", "error")
        return redirect(url_for('home'))


# DASHBOARD
@app.route('/dashboard/<idNumber>')
def dashboard(idNumber):
    conn = sqlite3.connect('db.sqlite3')
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users WHERE idNumber=?", (idNumber,))
    user = cursor.fetchone()
    conn.close()

    if user:
        return render_template('dashboard.html', user=user)
    else:
        flash("User not found!", "error")
        return redirect(url_for('home'))


if __name__ == '__main__':
    app.run(debug=True)