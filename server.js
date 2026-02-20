const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const app = express();

// Настройки
app.use(express.json());
app.use(express.static(path.join(__dirname, '..'))); // папка с сайтом

// Подключение к MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'project'
});

// Подключаемся к базе
db.connect(err => {
    if (err) {
        console.error('❌ Ошибка подключения к MySQL:', err);
    } else {
        console.log('✅ MySQL подключен! База project готова к работе');
    }
});

// API для получения отзывов
app.get('/api/reviews', (req, res) => {
    db.query('SELECT * FROM reviews WHERE is_active = true', (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(results);
        }
    });
});

// API для отправки заявки
app.post('/api/applications', (req, res) => {
    const { name, phone, telegram, city, direction, comment } = req.body;
    
    db.query(
        'INSERT INTO applications (name, phone, telegram, city, direction, comment) VALUES (?, ?, ?, ?, ?, ?)',
        [name, phone, telegram, city, direction, comment],
        (err, result) => {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json({ success: true, message: 'Заявка успешно отправлена!' });
            }
        }
    );
});

// Запуск сервера
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на http://localhost:${PORT}`);
});