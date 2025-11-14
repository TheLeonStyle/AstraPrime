<script>
	import { onMount } from 'svelte';
	import MaskInput from 'svelte-input-mask/MaskInput.svelte';
	import { messageSent } from '$lib/stores.js';
	import { formatPhoneNumber, submitForm } from '$lib/utils/formHandlers.js';

	let tomorrowDate; // Дата завтрашнего дня в формате 'дд.мм.гггг'
	let phoneNumber = ''; // Введенный номер телефона

	// Функция для получения даты завтрашнего дня в формате 'дд.мм.гггг'
	const getTomorrowDate = () => {
		const today = new Date();
		const tomorrow = new Date(today);
		tomorrow.setDate(today.getDate() + 1);
		return tomorrow.toLocaleDateString('ru-RU');
	};

	// Обработчик изменения номера телефона
	const handleChange = (event) => {
		phoneNumber = formatPhoneNumber(event.detail.inputState.maskedValue);
	};

	// Обработчик отправки формы
	const handleSubmit = async (event) => {
		event.preventDefault();
		await submitForm(phoneNumber);
	};

	onMount(() => (tomorrowDate = getTomorrowDate()));
</script>

<section class="feedback" id="feedback">
	<div class="feedback__container">
		<div class="feedback__text">
			<p class="feedback__suptitle">Только до {tomorrowDate}</p>
			<h2 class="feedback__title" id="feedback-title">Закажите выезд мастера и диагностику бесплатно</h2>
			<p class="feedback__subtitle">Оставьте заявку, мы свяжемся для уточнения деталей</p>
			<form action="#" class="feedback__form" aria-labelledby="feedback-title" on:submit={handleSubmit}>
				<label for="feedback__input" class="feedback__label">Введите свой телефон</label>
				<MaskInput maskChar="_" mask="+7 (000) 000-00-00" id="feedback__input" required aria-label="Введите телефон для заявки" on:change={handleChange} autocomplete="off" />
				<button class="feedback__submit" type="submit" aria-label="Оставить заявку" disabled={$messageSent}>Оставить заявку</button>
			</form>
			{#if $messageSent}
				<p class="feedback__confirmation">Заяка отправлена</p>
			{/if}
		</div>

		<div class="feedback__image">
			<img src="/img/feedback/image.webp" alt="Специалист по ремонту" loading="lazy" />
		</div>
	</div>
</section>

<style lang="scss">
	.feedback {
		@include adaptiveValue('margin-bottom', 50, 20, 767, 320, 1);
		/* .feedback__container */
		&__container {
			display: flex;
			justify-content: space-between;
			gap: rem(20);

			background-color: #0e1025;
			border-radius: rem(14);
			padding: rem(50) rem(50) 0 rem(50);
			// background-color: #11417a;
			@media (max-width: $tablet) {
				position: relative;
				overflow: hidden;
			}
			@media (max-width: $mobile) {
				padding: rem(30) rem(15) 0 rem(15);
			}
		}
		/* .feedback__text */
		&__text {
			color: #ffffff;
			max-width: rem(600);
			margin-bottom: rem(30);

			position: relative;
			z-index: 2;

			@media (max-width: $mobile) {
				max-width: rem(700);
			}
		}
		/* .feedback__suptitle */
		&__suptitle {
			display: inline-block;
			border: 1px solid #ffffff;
			border-radius: rem(8);

			// font-size: rem(20);
			@include adaptiveValue('font-size', 20, 18, 767, 320, 1);
			font-weight: 600;

			padding: rem(5) rem(20);
			// margin-bottom: rem(45);
			@include adaptiveValue('margin-bottom', 45, 15, 767, 320, 1);
		}
		/* .feedback__title */
		&__title {
			// font-size: rem(48);
			@include adaptiveValue('font-size', 48, 28, 767, 320, 1);
			font-weight: 600;
			line-height: 1.2;

			// margin-bottom: rem(15);
			@include adaptiveValue('margin-bottom', 15, 10, 767, 320, 1);
		}
		/* .feedback__subtitle */
		&__subtitle {
			// font-size: rem(24);
			@include adaptiveValue('font-size', 24, 18, 767, 320, 1);
			// margin-bottom: rem(30);
			@include adaptiveValue('margin-bottom', 30, 15, 767, 320, 1);
		}
		/* .feedback__form */
		&__form {
			:global(input) {
				width: 47%;

				color: inherit;
				font-size: inherit;
				border: 2px solid #ffffff;
				border-radius: 10px;
				background: none;
				padding: rem(20);
				margin-right: rem(10);
				text-shadow: 0px 2px 2px rgba(0, 0, 0, 0.6);

				@media (max-width: $mobile) {
					margin-right: 0;
					width: 100%;
				}
			}
		}
		/* .feedback__label */
		&__label {
			display: block;
			@include adaptiveValue('font-size', 18, 16, 767, 320, 1);
			margin-bottom: rem(10);
		}
		/* .feedback__submit */
		&__submit {
			width: 47%;
			color: #0e1025;
			background-color: #ffffff;
			border-radius: rem(10);

			@include adaptiveValue('font-size', 20, 18, 767, 320, 1);
			font-weight: 600;
			transition: background-color 0.3s ease 0s;

			@include adaptiveValue('padding', 21, 15, 767, 320, 1);

			&:hover {
				background-color: rgba($color: #ffffff, $alpha: 0.8);
			}
			&[disabled] {
				background-color: rgba($color: #ffffff, $alpha: 0.8);
				cursor: default;
			}

			@media (max-width: $mobile) {
				width: 100%;
				display: block;
				margin-top: rem(10);
			}
		}

		&__confirmation {
		}
		/* .feedback__image */
		&__image {
			align-content: flex-end;
			position: relative;
			right: 3%;
			@media (max-width: $tablet) {
				position: absolute;
				bottom: -15%;
				right: 0;
				z-index: 1;
				opacity: 0.6;
			}

			img {
				max-width: 100%;
				height: auto;
			}
		}
	}
</style>
