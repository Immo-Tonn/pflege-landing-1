import type { VercelRequest, VercelResponse } from '@vercel/node';
import axios from 'axios';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Настройка CORS заголовков (чтобы фронтенд мог достучаться до этой функции)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Если это предварительный запрос от браузера (OPTIONS), сразу отвечаем успешным статусом
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Разрешаем только POST запросы
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, message } = req.body;
    
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return res.status(500).json({ error: 'Telegram credentials are not configured' });
    }

    // Формируем красивый текст для Telegram
    const telegramMessage = 
      `🔔 *Новая заявка с сайта!*\n\n` +
      `👤 *Имя:* ${name}\n` +
      `📧 *Email:* ${email}\n` +
      `💬 *Сообщение:* ${message}`;

    // Отправляем данные в Telegram API
    await axios.post(`https://api.telegram.org/bot${token}/sendMessage`, {
      chat_id: chatId,
      text: telegramMessage,
      parse_mode: 'Markdown',
    });
   // Возвращаем успешный ответ фронтенду
    return res.status(200).json({ success: true });

  } catch (error) {
    // Безопасно приводим ошибку к типу AxiosError или стандартному объекту Error
    const errorMessage = axios.isAxiosError(error)
      ? error.response?.data || error.message
      : (error as Error).message;

    console.error('Ошибка отправки в Telegram:', errorMessage);
    return res.status(500).json({ error: 'Ошибка сервера при отправке сообщения' });
  }
}
