<script>
	import { onMount } from 'svelte';
	import { submitForm } from '$lib/utils/formHandlers.js';

	let visibleCount = 5;
	let selectedGrade = 1;
	let visibleForm = false;
	let messageSent = false;
	let reviews = Array(visibleCount).fill({ title: '', date: '', name: '', rating: 0 });

	async function getReviews() {
		try {
			const response = await fetch('/reviews/').then((res) => res.json());
			reviews = response.reviews;
		} catch (error) {
			console.error(error);
		}
	}

	// Функция для отображения больше отзывов
	const showMore = () => (visibleCount += 10);

	// Функция для выбора оценки
	const selectGrade = (grade) => (selectedGrade = grade);

	// Функция для отправки формы
	const handleSubmit = async (event) => {
		messageSent = true;
		visibleForm = false;
		event.preventDefault();

		let message = `Оценка отзыва: ${selectedGrade} из 5\nИмя: ${event.target.name.value}\nТекст: ${event.target.text.value}`;

		await submitForm(message, true);
	};

	onMount(() => {
		getReviews();
	});
</script>

<section class="reviews" id="reviews">
	<div class="reviews__container">
		<h3 class="reviews__text">Отзывы клиентов</h3>

		<div class="reviews__info">
			<p>
				На сайте <b>{reviews.length}</b>
				отзывов
			</p>
			<p>
				Средняя оценка <b>4.8</b>
			</p>
			<button class="reviews__add" aria-label="Добавить отзыв" disabled={messageSent} on:click={() => (visibleForm = !visibleForm)}>Добавить отзыв</button>
		</div>

		{#if messageSent}
			<p class="reviews__confirmation">Отзыв отправлен</p>
		{/if}

		{#if visibleForm}
			<form action="#" class="reviews__form" on:submit={handleSubmit}>
				<div class="reviews__grades" role="group" aria-label="Оценка отзыва">
					{#each Array(5) as _, index}
						<button class="reviews__grade" type="button" aria-label="{index + 1} звезда" class:selected={index + 1 <= selectedGrade} on:click={() => selectGrade(index + 1)}>&#xe800;</button>
					{/each}
				</div>
				<input type="text" name="name" placeholder="Ваше имя" aria-label="Ваше имя" required autocomplete="off" minlength="3" maxlength="20" class="reviews__input" />
				<textarea type="text" name="text" placeholder="Текст отзыва" aria-label="Текст отзыва" required autocomplete="off" minlength="5" maxlength="360" rows="3" resize="none" class="reviews__textarea"></textarea>
				<button type="submit" aria-label="Оставить отзыв" class="reviews__submit">Оставить отзыв</button>
			</form>
		{/if}

		{#if reviews.length}
			<ul class="reviews__items">
				{#each reviews.slice(0, visibleCount) as review}
					<li class="reviews__item {!review.rating ? 'reviews__item--skeleton' : ''}">
						<div class="reviews__top">
							<p class="reviews__name">{review.name}</p>
							<div class="reviews__stars" aria-label="Рейтинг {review.rating} звезд">
								{#each Array(review.rating) as _}
									<i class="reviews__star" aria-label="1 звезда">&#xe800;</i>
								{/each}
							</div>
							<p class="reviews__date">{review.date}</p>
						</div>
						<p class="reviews__title">{review.title}</p>
					</li>
				{/each}
			</ul>

			{#if visibleCount < reviews.length}
				<button class="reviews__button" aria-label="Показать больше отзывов" on:click={showMore}>Показать больше отзывов</button>
			{:else}
				<button class="reviews__button" aria-label="Показать меньше отзывов" on:click={() => (visibleCount = 3)}>Показать меньше отзывов</button>
			{/if}
		{/if}
	</div>
</section>

<style lang="scss">
	.reviews {
		@include adaptiveValue('margin-bottom', 50, 35, 991, 320, 1);
		/* .reviews__container */
		&__container {
		}
		/* .reviews__text */
		&__text {
			@include adaptiveValue('font-size', 40, 30, 767, 320, 1);
			font-weight: 700;
			color: #11417a;
			text-align: center;

			@include adaptiveValue('margin-bottom', 40, 20, 767, 320, 1);
		}
		/* .reviews__info */
		&__info {
			display: grid;
			grid-template-columns: repeat(2, auto);

			@include adaptiveValue('font-size', 20, 18, 767, 320, 1);

			padding: 0 rem(20);
			margin-bottom: rem(20);
			b {
				color: #0056b3;
				@include adaptiveValue('font-size', 24, 20, 767, 320, 1);
				font-weight: 600;
			}

			@media (max-width: $mobileSmall) {
				padding: 0;
			}
		}
		/* .reviews__add */
		&__add {
			grid-row: 1/3;
			grid-column: 2/3;
			align-self: flex-end;
			justify-self: flex-end;

			background-color: #007bff;
			color: #ffffff;
			@include adaptiveValue('font-size', 18, 16, 767, 320, 1);
			font-weight: 600;
			border-radius: rem(6);
			transition: background-color 0.3s ease 0s;

			padding: rem(10);

			&:hover {
				background-color: #0056b3;
			}

			&[disabled] {
				cursor: default;
				background-color: #0056b3;
			}
		}
		/* .reviews__form */
		&__form {
			display: flex;
			flex-direction: column;
			gap: rem(5);
			margin-bottom: rem(20);
		}
		/* .reviews__grades */
		&__grades {
		}
		/* .reviews__grade */
		&__grade {
			font-family: 'Icon-fonts';
			@include adaptiveValue('font-size', 36, 26, 767, 320, 1);
			color: #666666;
			cursor: pointer;
			&.selected {
				color: #fae348;
			}
		}

		/* .reviews__input */
		&__input {
			color: #666666;
			@include adaptiveValue('font-size', 18, 16, 767, 320, 1);
			text-transform: capitalize;
			border-radius: 10px;
			padding: rem(15);
		}
		/* .reviews__textarea */
		&__textarea {
			color: #666666;
			@include adaptiveValue('font-size', 18, 16, 767, 320, 1);
			border-radius: 10px;
			padding: rem(15);
			resize: none;
		}
		/* .reviews__submit */
		&__submit {
			background-color: #007bff;
			color: #ffffff;
			@include adaptiveValue('font-size', 18, 16, 767, 320, 1);
			font-weight: 600;
			border-radius: rem(6);
			transition: background-color 0.3s ease 0s;

			padding: rem(10);
			align-self: center;

			&:hover {
				background-color: #0056b3;
			}
		}

		&__confirmation {
			color: #007bff;
			text-align: center;
			font-weight: 700;
			font-size: rem(18);
			margin-bottom: rem(10);
		}

		/* .reviews__items */
		&__items {
		}
		/* .reviews__item */
		&__item {
			background-color: #ffffff;
			border: 1px solid #e1e1e1;
			border-radius: rem(6);

			padding: rem(20);
			margin-bottom: rem(10);

			&--skeleton {
				padding: rem(50);
			}

			@media (max-width: $mobileSmall) {
				padding: rem(10);
			}
		}
		/* .reviews__top */
		&__top {
			display: flex;
			align-items: center;
			gap: rem(10);
		}
		/* .reviews__name */
		&__name {
			color: #007bff;
			@include adaptiveValue('font-size', 26, 18, 767, 320, 1);
			font-weight: 600;
			text-transform: capitalize;
			line-height: 1;
			@media (max-width: $mobileSmall) {
				flex: 1;
			}
		}
		/* .reviews__stars */
		&__stars {
			flex: 1;
			@media (max-width: $mobileSmall) {
				flex: none;
			}
		}
		/* .reviews__star */
		&__star {
			font-family: 'Icon-fonts';
			// font-size: rem(26);
			@include adaptiveValue('font-size', 26, 14, 767, 320, 1);
			color: #fae348;
		}
		/* .reviews__date */
		&__date {
			@include adaptiveValue('font-size', 18, 14, 767, 320, 1);
			line-height: 1;
		}
		/* .reviews__title */
		&__title {
			color: #666666;
			@include adaptiveValue('font-size', 20, 16, 767, 320, 1);
		}

		&__button {
			width: 100%;
			background-color: #007bff;
			color: #ffffff;
			@include adaptiveValue('font-size', 18, 16, 767, 320, 1);
			font-weight: 600;
			border-radius: rem(6);
			transition: background-color 0.3s ease 0s;

			@include adaptiveValue('padding', 15, 10, 767, 320, 1);

			&:hover {
				background-color: #0056b3;
			}
		}
	}
</style>
