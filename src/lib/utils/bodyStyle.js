import { browser } from '$app/environment';
import { onMount } from 'svelte';
import { get } from 'svelte/store';

/**
 * Функция для управления стилем overflow у body на основе состояния.
 * @param {import('svelte/store').Writable} store - реактивное состояние (например, burgerActive или activeCallback).
 */
export const manageBodyStyle = (store) => {
	if (browser) {
		onMount(() => {
			// Функция для обновления стиля overflow
			const updateBodyStyle = (value) => {
				document.body.style.overflow = value ? 'hidden' : '';
			};

			// Подписка на изменения состояния
			const unsubscribe = store.subscribe(updateBodyStyle);

			// Начальная установка стиля
			updateBodyStyle(get(store));

			// Очистка подписки при размонтировании компонента
			return () => {
				document.body.style.overflow = ''; // Восстанавливаем прокрутку
				unsubscribe(); // Убираем подписку
			};
		});
	}
};
