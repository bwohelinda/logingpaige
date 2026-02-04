const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // oyaage mysql username eka
    password: '', // oyaage mysql password eka
    database: 'user_db'
});

db.connect(err => {
    if (err) throw err;
    console.log('MySQL Connected...');
});

// Register API
app.post('/register', async (req, res) => {
    const { firstName, lastName, email, phone, dob, password } = req.body;
    
    // Password eka encrypt kirima (Security)
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = "INSERT INTO users (first_name, last_name, email, phone, dob, password) VALUES (?, ?, ?, ?, ?, ?)";
    db.query(sql, [firstName, lastName, email, phone, dob, hashedPassword], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.send({ message: "User registered successfully!" });
    });
});

// Login API
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const sql = "SELECT * FROM users WHERE email = ?";
    
    db.query(sql, [email], async (err, results) => {
        if (err || results.length === 0) return res.status(400).send("User not found");
        
        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (isMatch) {
            res.send({ message: "Login Successful", user: user });
        } else {
            res.status(400).send("Invalid Password");
        }
    });
});

app.listen(5000, () => console.log('Server running on port 5000'));