import { json } from '@sveltejs/kit';
import dotenv from 'dotenv';

dotenv.config(); // Загружаем переменные окружения

/**
 * Обработчик запроса на отправку номера телефона в Telegram.
 * @param {import('@sveltejs/kit').RequestEvent} event - Запрос от клиента.
 * @returns {Promise<Response>} - Ответ с статусом 200 или ошибкой.
 */
export async function POST(event) {
	try {
		const { phoneNumber } = await event.request.json(); // Получаем номер телефона из запроса

		if (!phoneNumber) {
			return json({ error: 'Номер телефона не указан' }, { status: 400 });
		}

		const token = process.env.TELEGRAM_BOT_TOKEN;
		const chatId = process.env.TELEGRAM_CHAT_ID;

		const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				chat_id: chatId,
				text: phoneNumber
			})
		});

		if (!response.ok) {
			const errorData = await response.json();
			console.error('Ошибка при отправке сообщения в Telegram:', errorData);
			throw new Error('Ошибка при отправке сообщения в Telegram');
		}

		return json({ message: 'Сообщение отправлено успешно' }, { status: 200 });
	} catch (error) {
		console.error('Ошибка:', error);
		return json({ error: 'Ошибка при обработке запроса' }, { status: 500 });
	}
}
