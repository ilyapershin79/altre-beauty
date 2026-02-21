const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Получить все курсы
router.get('/', async (req, res) => {
  try {
    const [courses] = await db.query('SELECT * FROM courses ORDER BY created_at DESC');
    res.json(courses);
  } catch (error) {
    console.error('Ошибка получения курсов:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// Получить курс по ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [courses] = await db.query('SELECT * FROM courses WHERE id = ?', [id]);
    
    if (courses.length === 0) {
      return res.status(404).json({ error: 'Курс не найден' });
    }

    res.json(courses[0]);
  } catch (error) {
    console.error('Ошибка получения курса:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// Получить уроки курса
router.get('/:id/lessons', async (req, res) => {
  try {
    const { id } = req.params;
    const [lessons] = await db.query(
      'SELECT * FROM lessons WHERE course_id = ? ORDER BY created_at ASC',
      [id]
    );
    res.json(lessons);
  } catch (error) {
    console.error('Ошибка получения уроков:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

module.exports = router;