const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Получить профиль пользователя
router.get('/me', async (req, res) => {
  try {
    const userId = req.query.userId; // Для простоты передаём userId в query
    
    if (!userId) {
      return res.status(400).json({ error: 'Необходимо указать userId' });
    }

    const [users] = await db.query('SELECT id, email, name, role FROM users WHERE id = ?', [userId]);
    
    if (users.length === 0) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    const user = users[0];

    // Получить курсы пользователя
    const [courses] = await db.query(`
      SELECT c.*, uc.purchased_at 
      FROM user_courses uc
      JOIN courses c ON uc.course_id = c.id
      WHERE uc.user_id = ?
    `, [userId]);

    res.json({ user, courses });
  } catch (error) {
    console.error('Ошибка получения профиля:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// Получить прогресс уроков
router.get('/progress', async (req, res) => {
  try {
    const userId = req.query.userId;
    
    if (!userId) {
      return res.status(400).json({ error: 'Необходимо указать userId' });
    }

    const [progress] = await db.query(`
      SELECT up.*, l.title as lesson_title, l.course_id, c.title as course_title
      FROM user_progress up
      JOIN lessons l ON up.lesson_id = l.id
      JOIN courses c ON l.course_id = c.id
      WHERE up.user_id = ?
    `, [userId]);

    res.json(progress);
  } catch (error) {
    console.error('Ошибка получения прогресса:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

module.exports = router;