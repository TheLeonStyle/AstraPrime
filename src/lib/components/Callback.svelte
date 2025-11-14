<script>
	import { activeCallback, messageSent } from '$lib/stores';
	import MaskInput from 'svelte-input-mask/MaskInput.svelte';
	import { manageBodyStyle } from '$lib/utils/bodyStyle.js';
	import { formatPhoneNumber, submitForm } from '$lib/utils/formHandlers.js';

	let phoneNumber = ''; // Введенный номер телефона

	const closeCallback = () => activeCallback.deactivate(); // Закрытие компонента Callback

	manageBodyStyle(activeCallback); // Управление стилем overflow

	// Обработчик изменения номера телефона
	const handleChange = (event) => {
		phoneNumber = formatPhoneNumber(event.detail.inputState.maskedValue);
	};

	// Обработчик отправки формы
	const handleSubmit = async (event) => {
		event.preventDefault();
		await submitForm(phoneNumber);
	};
</script>

<div
	class="callback"
	role="dialog"
	aria-labelledby="callback__title"
	aria-describedby="callback__subtitle"
	on:click={closeCallback}>
	<div class="callback__wrapper" on:click|stopPropagation>
		<button class="callback__close" aria-label="Закрыть" on:click={closeCallback}></button>

		<h6 class="callback__title" id="callback__title">Заказать обратный звонок</h6>
		<p class="callback__subtitle" id="callback__subtitle">Перезвоним через 17 секунд</p>
		<form action="#" class="callback__form" on:submit={handleSubmit}>
			<MaskInput
				maskChar="_"
				mask="+7 (000) 000-00-00"
				required
				aria-label="Введите телефон для заявки"
				on:change={handleChange} />
			<button class="callback__submit" type="submit" aria-label="Заказать обратный звонок" disabled={$messageSent}>
				Позвоните мне
			</button>
		</form>
		{#if $messageSent}
			<p class="callback__confirmation">Заяка отправлена</p>
		{/if}
	</div>
</div>

<style lang="scss">
	.callback {
		position: fixed;
		top: 0;
		left: 0;
		z-index: 20;
		background-color: rgba($color: #000000, $alpha: 0.6);
		width: 100%;
		height: 100vh;
		/* .callback__wrapper */
		&__wrapper {
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			// background-color: #0e1025;
			background-color: #2b5f9a;
			padding: rem(20);
			border-radius: rem(10);
			overflow: auto;
			max-height: 100%;
			// max-width: rem(500);
			// width: 100%;

			text-align: right;
			line-height: 1.2;

			@media (max-width: $mobile) {
				@include adaptiveValue('width', 400, 280, 767, 320, 1);
			}
		}

		/* .callback__close */
		&__close {
			width: rem(15);
			height: rem(15);
			position: relative;
			transition: transform 0.3s ease 0s;

			&:before,
			&:after {
				content: '';
				display: block;
				width: 100%;
				height: rem(2);
				background-color: #ffffff;
				position: absolute;
				top: 50%;
				left: 50%;
				transition: transform 0.3s ease 0s;
			}

			&:before {
				transform: translate(-50%, -50%) rotate(45deg);
			}

			&:after {
				transform: translate(-50%, -50%) rotate(-45deg);
			}
		}
		/* .callback__title */
		&__title {
			color: #ffffff;
			@include adaptiveValue('font-size', 20, 18, 767, 320, 1);
			font-weight: 600;
			text-transform: uppercase;
			text-align: center;
		}
		/* .callback__subtitle */
		&__subtitle {
			color: rgba($color: #ffffff, $alpha: 0.7);
			@include adaptiveValue('font-size', 16, 14, 767, 320, 1);
			margin-bottom: rem(10);
			text-align: center;
		}
		/* .callback__form */
		&__form {
			display: flex;
			flex-direction: column;
			gap: rem(10);

			:global(input) {
				color: inherit;
				font-weight: 700;
				@include adaptiveValue('font-size', 18, 16, 767, 320, 1);
				background-color: #ffffff;
				border-radius: rem(20);
				padding: rem(10) rem(20);
			}
		}
		/* .callback__submit */
		&__submit {
			color: #ffffff;
			@include adaptiveValue('font-size', 18, 16, 767, 320, 1);
			background-color: rgba($color: #0e1025, $alpha: 0.7);
			border-radius: rem(20);
			padding: rem(10) rem(20);
			transition: background-color 0.3s ease 0s;

			&:hover {
				background-color: #0e1025;
			}

			&[disabled] {
				background-color: #0e1025;
				cursor: default;
			}
		}
		&__confirmation {
			text-align: center;
			color: #ffffff;
			font-size: rem(18);
		}
	}
</style>
