<script>
	import { browser } from '$app/environment';
	import { burgerActive, nav, scrolled } from '$lib/stores.js';
	import { scrollToSection } from '$lib/utils/scroll.js';

	// Функция для управления бургер-меню
	const handleBurger = () => {
		burgerActive.update((value) => (value = !value));
	};

	// Добавляем события только если мы на стороне браузера
	if (browser) {
		// Обработчик изменения размера окна
		window.addEventListener('resize', (event) => {
			if (event.target.innerWidth > 767) {
				burgerActive.set(false);
			}
		});

		// Обработчик прокрутки страницы
		// По умолчанию проверяет прокрутку вниз
		if (window.scrollY > 50) {
			scrolled.set(true);
		}
		// Обработчик прокрутки страницы
		window.addEventListener('scroll', () => {
			if (window.scrollY > 50) {
				scrolled.set(true);
			} else {
				scrolled.set(false);
			}
		});
	}
</script>

<header class="header {$scrolled && !$burgerActive ? 'background' : ''}">
	<div class="header__container">
		<div class="header__logo">
			<!-- <picture>
				<source srcset="img/header/logo.webp" type="image/webp" />
				<img
					src="img/header/logo.png"
					alt="Логотип компании, занимающейся ремонтом бытовой техники"
					aria-label="Логотип компании" />
			</picture> -->
			<h2 class="header__title">
				Astra
				<span>Prime</span>
			</h2>
			<span class="header__subtitle">Ремонт бытовой техники</span>
		</div>

		<nav class="header__nav">
			{#each $nav as obj}
				<button
					class="header__button"
					aria-label="Перейти к разделу {obj.title}"
					on:click={() => scrollToSection(obj.id)}>
					{obj.title}
				</button>
			{/each}
		</nav>

		<button
			class="header__burger {$burgerActive ? 'active' : ''}"
			aria-label="Открыть/закрыть меню"
			on:click={handleBurger}>
			<span></span>
		</button>
	</div>
</header>

<style lang="scss">
	.header {
		position: fixed;

		top: 0;
		z-index: 10;
		width: 100%;

		padding: rem(20) 0 rem(5) 0;
		@include adaptiveValue('padding-top', 20, 10, 991, 767, 1);
		border-bottom: 1px solid rgba(213, 230, 245, 0.3);
		transition:
			background-color 0.3s ease 0s,
			padding 0.3s ease 0s;

		&.background {
			padding: rem(10) 0 rem(5) 0;
			background-color: rgba($color: #11417a, $alpha: 0.8);
		}

		// @media (min-width: $mobile) {
		// position: fixed;

		// &.background {
		// 	padding: rem(10) 0 rem(5) 0;
		// 	background-color: rgba($color: #11417a, $alpha: 0.8);
		// }
		// }
		/* .header__container */
		&__container {
			display: flex;
			justify-content: space-between;
			align-items: center;
		}
		/* .header__logo */
		&__logo {
			display: flex;
			flex-direction: column;
		}

		&__title {
			font-family: 'Magistral', sans-serif;
			color: #ffffff;
			font-size: rem(24);
			font-weight: 700;
			text-transform: uppercase;
			line-height: 1;

			display: flex;

			span {
				color: #accbed;
			}
		}
		&__subtitle {
			font-size: rem(10);
			text-transform: uppercase;
			color: #fff;
			letter-spacing: 3px;
		}
		/* .header__nav */
		&__nav {
			@media (max-width: $mobile) {
				display: none;
			}
		}
		/* .header__button */
		&__button {
			color: #ffffff;
			letter-spacing: 0.6px;
			font-size: rem(16);
			font-weight: 700;
			padding: 3px 15px;
			transition: color 0.3s ease 0s;

			&:not(:last-child) {
				border-right: 1px dotted #82a4c7;
			}

			&:hover {
				color: rgba($color: #ffffff, $alpha: 0.6);
			}
		}

		/* .header__burger */
		&__burger {
			width: rem(30);
			height: rem(24);
			position: relative;

			@media (min-width: $mobile) {
				display: none;
			}

			span,
			&:before,
			&:after {
				content: '';
				display: block;
				width: 100%;
				height: rem(2);
				background-color: #fff;
				position: absolute;
				transition:
					top 0.3s ease 0s,
					transform 0.3s ease 0s,
					width 0.2s ease 0s;
			}

			&:before {
				top: 0;
			}

			span {
				top: 50%;
				transform: translateY(-50%);
			}

			&::after {
				bottom: 0;
			}

			&.active {
				&:before {
					top: 50%;
					transform: translateY(-50%) rotate(45deg);
				}

				span {
					width: 0;
				}

				&::after {
					top: 50%;
					transform: translateY(-50%) rotate(-45deg);
				}
			}
		}
	}
</style>
