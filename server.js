require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Подключение маршрутов
const authRoutes = require('./routes/auth');
const coursesRoutes = require('./routes/courses');
const profileRoutes = require('./routes/profile');

app.use('/api/auth', authRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/profile', profileRoutes);

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('<h1>Altre Beauty</h1><p>Сайт запущен!</p>');
});

app.listen(PORT, () => {
  console.log(`Сервер работает на порту ${PORT}`);
});