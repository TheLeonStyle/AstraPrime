import { readable, writable } from 'svelte/store';

export const burgerActive = writable(false);
export const nav = readable([
	{ title: 'Услуги', id: 'services' },
	{ title: 'Цены', id: 'prices' },
	{ title: 'Заявка', id: 'feedback' },
	{ title: 'Отзывы', id: 'reviews' },
	{ title: 'Контакты', id: 'footer' }
]);

export const scrolled = writable(false);
export const messageSent = writable(false);

// Функция для управления компонентом Callback
function createActiveCallback() {
	const { subscribe, set } = writable(false);

	return {
		subscribe,
		activate: () => set(true),
		deactivate: () => set(false)
	};
}

export const activeCallback = createActiveCallback();

