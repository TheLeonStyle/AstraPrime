import { messageSent } from '$lib/stores';
/**
 * Форматирует номер телефона, удаляя все символы, кроме цифр и символа +.
 * @param {string} maskedValue - Введенный номер телефона.
 * @returns {string} - Очищенный от ненужных символов номер телефона.
 */
export function formatPhoneNumber(maskedValue) {
	return maskedValue.replace(/[^0-9+]/g, '');
}

/**
 * Отправляет данные формы на сервер.
 * @param {string} phoneNumber - Номер телефона для отправки.
 * @param {boolean} isReview - Отправлется ли отправка из компонента Reviews
 * @returns {Promise<void>}
 */

export async function submitForm(phoneNumber, isReview = false) {
	if (phoneNumber) {
		try {
			if (!isReview) {
				messageSent.set(true);
			}
			const response = await fetch('/telegram/', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ phoneNumber })
			});

			if (!response.ok) {
				throw new Error('Произошла ошибка при отправке данных');
			}
		} catch (error) {
			alert('Произошла ошибка при отправке заявки. Попробуйте еще раз.', error);
			messageSent.set(false);
		}
	}
}
