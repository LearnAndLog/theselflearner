"""
The Self Learner - Python Flask Backend
Features:
- SQLite Database (automatically creates 'self_learner.db' on first run)
- User Registration, Login, Logout & Session Management
- Password Hashing (using Werkzeug security)
- REST API endpoints to fetch PDFs & Study Roadmap data
- Admin-only endpoint to add new PDFs without editing HTML manually
"""

import os
import sqlite3
from functools import wraps
from flask import Flask, request, jsonify, session, send_from_directory
from werkzeug.security import generate_password_hash, check_password_hash

# Initialize Flask app
# static_folder='.' lets Flask serve your existing index.html directly
app = Flask(__name__, static_folder='.', static_url_path='')

# Secret key for securing login sessions (set a strong random key in production!)
app.secret_key = os.environ.get('FLASK_SECRET_KEY', 'change-this-secret-key-for-the-self-learner-2026')

DB_PATH = 'self_learner.db'


# ============================================================
# 1. DATABASE HELPERS & INITIALIZATION
# ============================================================
def get_db():
    """Creates a database connection with dictionary-like row access."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    """Creates tables and seeds sample PDFs & an admin account if empty."""
    conn = get_db()
    cur = conn.cursor()

    # Users table (students & admins)
    cur.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            role TEXT NOT NULL DEFAULT 'student',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # PDFs table (replaces hardcoded pdfData in HTML)
    cur.execute("""
        CREATE TABLE IF NOT EXISTS pdfs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            subject TEXT NOT NULL,
            size TEXT DEFAULT '2.0 MB',
            pages TEXT DEFAULT '20 Pages',
            downloads INTEGER DEFAULT 0,
            tag TEXT DEFAULT 'New',
            url TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Seed default Admin account (Email: admin@theselflearner.in | Pass: admin123)
    cur.execute("SELECT id FROM users WHERE email = ?", ('admin@theselflearner.in',))
    if not cur.fetchone():
        cur.execute(
            "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
            ('Admin', 'admin@theselflearner.in', generate_password_hash('admin123'), 'admin')
        )

    # Seed sample PDFs if table is empty
    cur.execute("SELECT COUNT(*) as count FROM pdfs")
    if cur.fetchone()['count'] == 0:
        sample_pdfs = [
            ("Electrostatics Complete Chapter Notes", "Physics", "4.2 MB", "38 Pages", 3400, "Most Popular",
             "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"),
            ("Organic Chemistry Reaction Mechanisms", "Chemistry", "6.8 MB", "52 Pages", 2900, "Handwritten",
             "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"),
            ("Calculus Formula Sheet & Shortcuts", "Mathematics", "2.1 MB", "14 Pages", 5100, "Quick Revision",
             "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"),
        ]
        cur.executemany("""
            INSERT INTO pdfs (title, subject, size, pages, downloads, tag, url)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        """, sample_pdfs)

    # Attempts table (powers server-side Mastery Map sync)
    cur.execute("""
        CREATE TABLE IF NOT EXISTS attempts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            question_id TEXT NOT NULL,
            is_correct INTEGER NOT NULL,
            chapter TEXT,
            subtopic TEXT,
            attempted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    """)

    # Wrong Questions table (powers Spaced Repetition "Fix Mistakes" sync)
    cur.execute("""
        CREATE TABLE IF NOT EXISTS wrong_questions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            question_id TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'wrong',
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(user_id, question_id),
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    """)

    # Mock Results table (stores timed mock test history & scores)
    cur.execute("""
        CREATE TABLE IF NOT EXISTS mock_results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            test_name TEXT NOT NULL,
            score INTEGER NOT NULL,
            total INTEGER NOT NULL,
            time_taken TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    """)

    conn.commit()
    conn.close()


# ============================================================
# 2. AUTHENTICATION DECORATORS
# ============================================================
def login_required(f):
    """Protects routes so only logged-in users can access them."""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            return jsonify({'error': 'Please log in to continue.'}), 401
        return f(*args, **kwargs)
    return decorated_function


def admin_required(f):
    """Protects routes so only admins can add/delete PDFs."""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if session.get('role') != 'admin':
            return jsonify({'error': 'Admin access required.'}), 403
        return f(*args, **kwargs)
    return decorated_function


# ============================================================
# 3. SERVE FRONTEND (index.html)
# ============================================================
@app.route('/')
def serve_home():
    """Serves your existing index.html portal."""
    return send_from_directory('.', 'index.html')


# ============================================================
# 4. AUTHENTICATION ROUTES (Register / Login / Logout / Me)
# ============================================================
@app.route('/api/register', methods=['POST'])
def register():
    """Registers a new student account."""
    try:
        data = request.get_json() or {}
        name = data.get('name', '').strip()
        email = data.get('email', '').strip().lower()
        password = data.get('password', '')

        if not name or not email or not password:
            return jsonify({'error': 'Name, email, and password are required.'}), 400
        if len(password) < 6:
            return jsonify({'error': 'Password must be at least 6 characters long.'}), 400

        conn = get_db()
        try:
            conn.execute(
                "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
                (name, email, generate_password_hash(password), 'student')
            )
            conn.commit()
        except sqlite3.IntegrityError:
            return jsonify({'error': 'An account with this email already exists.'}), 409
        finally:
            conn.close()

        return jsonify({'message': 'Account created successfully! You can now log in.'}), 201
    except Exception as e:
        return jsonify({'error': f'Server error: {str(e)}'}), 500


@app.route('/api/login', methods=['POST'])
def login():
    """Logs in a user and stores their session."""
    try:
        data = request.get_json() or {}
        email = data.get('email', '').strip().lower()
        password = data.get('password', '')

        if not email or not password:
            return jsonify({'error': 'Email and password are required.'}), 400

        conn = get_db()
        user = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
        conn.close()

        if not user or not check_password_hash(user['password_hash'], password):
            return jsonify({'error': 'Invalid email or password.'}), 401

        # Store user info in secure session cookie
        session['user_id'] = user['id']
        session['name'] = user['name']
        session['email'] = user['email']
        session['role'] = user['role']

        return jsonify({
            'message': 'Login successful!',
            'user': {
                'id': user['id'],
                'name': user['name'],
                'email': user['email'],
                'role': user['role']
            }
        }), 200
    except Exception as e:
        return jsonify({'error': f'Server error: {str(e)}'}), 500


@app.route('/api/logout', methods=['POST'])
def logout():
    """Clears the user session."""
    session.clear()
    return jsonify({'message': 'Logged out successfully.'}), 200


@app.route('/api/me', methods=['GET'])
def current_user():
    """Returns the currently logged-in user (if any)."""
    if 'user_id' not in session:
        return jsonify({'authenticated': False, 'user': None}), 200
    return jsonify({
        'authenticated': True,
        'user': {
            'id': session['user_id'],
            'name': session['name'],
            'email': session['email'],
            'role': session['role']
        }
    }), 200


# ============================================================
# 5. PDF DATABASE API ROUTES
# ============================================================
@app.route('/api/pdfs', methods=['GET'])
def get_pdfs():
    """Fetches all PDFs from the SQLite database."""
    try:
        conn = get_db()
        rows = conn.execute("SELECT * FROM pdfs ORDER BY id DESC").fetchall()
        conn.close()
        return jsonify([dict(row) for row in rows]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/pdfs', methods=['POST'])
@login_required
@admin_required
def add_pdf():
    """Admin-only route to add a new PDF to the database."""
    try:
        data = request.get_json() or {}
        title = data.get('title', '').strip()
        subject = data.get('subject', '').strip()
        url = data.get('url', '').strip()

        if not title or not subject or not url:
            return jsonify({'error': 'Title, subject, and PDF URL are required.'}), 400

        conn = get_db()
        cur = conn.execute("""
            INSERT INTO pdfs (title, subject, size, pages, tag, url)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (
            title,
            subject,
            data.get('size', '2.0 MB'),
            data.get('pages', '20 Pages'),
            data.get('tag', 'New'),
            url
        ))
        conn.commit()
        new_id = cur.lastrowid
        conn.close()

        return jsonify({'message': 'PDF added to database!', 'id': new_id}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/pdfs/<int:pdf_id>/download', methods=['POST'])
def track_download(pdf_id):
    """Increments download counter whenever a student downloads a PDF."""
    try:
        conn = get_db()
        conn.execute("UPDATE pdfs SET downloads = downloads + 1 WHERE id = ?", (pdf_id,))
        conn.commit()
        conn.close()
        return jsonify({'message': 'Download tracked.'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


# ============================================================
# 5B. PYQ VAULT SYNC API ROUTES (Attempts, Mistakes, Mocks)
# ============================================================
@app.route('/api/attempts', methods=['POST'])
@login_required
def record_attempt():
    """Saves a student's question attempt for Mastery Map tracking."""
    try:
        data = request.get_json() or {}
        question_id = data.get('question_id', '').strip()
        if not question_id:
            return jsonify({'error': 'question_id is required.'}), 400

        conn = get_db()
        conn.execute("""
            INSERT INTO attempts (user_id, question_id, is_correct, chapter, subtopic)
            VALUES (?, ?, ?, ?, ?)
        """, (
            session['user_id'],
            question_id,
            1 if data.get('is_correct') else 0,
            data.get('chapter', ''),
            data.get('subtopic', '')
        ))
        conn.commit()
        conn.close()
        return jsonify({'message': 'Attempt saved.'}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/mistakes', methods=['GET', 'POST'])
@login_required
def handle_mistakes():
    """GET returns active mistakes; POST adds, updates, or marks a mistake fixed."""
    try:
        conn = get_db()
        if request.method == 'GET':
            rows = conn.execute(
                "SELECT question_id, status, updated_at FROM wrong_questions WHERE user_id = ? AND status != 'fixed'",
                (session['user_id'],)
            ).fetchall()
            conn.close()
            return jsonify([dict(r) for r in rows]), 200

        data = request.get_json() or {}
        question_id = data.get('question_id', '').strip()
        status = data.get('status', 'wrong').strip()
        if not question_id:
            conn.close()
            return jsonify({'error': 'question_id is required.'}), 400

        conn.execute("""
            INSERT INTO wrong_questions (user_id, question_id, status, updated_at)
            VALUES (?, ?, ?, CURRENT_TIMESTAMP)
            ON CONFLICT(user_id, question_id)
            DO UPDATE SET status = excluded.status, updated_at = CURRENT_TIMESTAMP
        """, (session['user_id'], question_id, status))
        conn.commit()
        conn.close()
        return jsonify({'message': 'Mistake status updated.'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/mock-results', methods=['GET', 'POST'])
@login_required
def handle_mock_results():
    """GET returns past mock test scores; POST saves a completed timed mock."""
    try:
        conn = get_db()
        if request.method == 'GET':
            rows = conn.execute(
                "SELECT test_name, score, total, time_taken, created_at FROM mock_results WHERE user_id = ? ORDER BY id DESC",
                (session['user_id'],)
            ).fetchall()
            conn.close()
            return jsonify([dict(r) for r in rows]), 200

        data = request.get_json() or {}
        conn.execute("""
            INSERT INTO mock_results (user_id, test_name, score, total, time_taken)
            VALUES (?, ?, ?, ?, ?)
        """, (
            session['user_id'],
            data.get('test_name', 'Mock Test'),
            int(data.get('score', 0)),
            int(data.get('total', 0)),
            data.get('time_taken', '00:00')
        ))
        conn.commit()
        conn.close()
        return jsonify({'message': 'Mock result saved.'}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500


# ============================================================
# 6. RUN THE SERVER
# ============================================================
if __name__ == '__main__':
    init_db()
    print("Database initialized: self_learner.db")
    print("Default Admin -> Email: admin@theselflearner.in | Password: admin123")
    app.run(debug=True, port=5000)