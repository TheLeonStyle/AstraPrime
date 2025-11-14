<script>
	import { burgerActive, nav, activeCallback } from '$lib/stores.js';
	import { scrollToSection } from '$lib/utils/scroll.js';
	import { manageBodyStyle } from '$lib/utils/bodyStyle.js';

	// Закрытие бургер-меню и переход к секции
	const handleBurger = (id) => {
		burgerActive.set(false);
		scrollToSection(id);
	};

	manageBodyStyle(burgerActive); // Управление стилем overflow

	// Функция управлением кнопкой "Заказать звонок"
	const handleButton = () => {
		burgerActive.set(false);
		activeCallback.activate();
	};
</script>

<div class="mobnav {$burgerActive ? 'active' : ''}">
	<nav class="mobnav__nav">
		{#each $nav as obj}
			<button class="mobnav__button" aria-label="Перейти к разделу {obj.title}" on:click={() => handleBurger(obj.id)}>
				{obj.title}
			</button>
		{/each}
	</nav>

	<footer class="mobnav__footer">
		<div class="mobnav__container">
			<button class="mobnav__call" aria-label="Заказать звонок" on:click={handleButton}>Заказать звонок</button>
			<p class="mobnav__info">Поможем быстро установить или отремонтировать бытовую технику из 1000 вариантов</p>
			<a href="tel:89275619779" aria-label="Позвонить по номеру +7 (927) 561 97 79" class="mobnav__phone">
				+7 (927) 561 97 79
			</a>
			<p class="mobnav__date">пн.-вс. 8:00-22:00</p>
		</div>
	</footer>
</div>

<style lang="scss">
	@use 'sass:math';
	.mobnav {
		display: flex;
		flex-direction: column;

		padding: rem(56) 0 rem(10);
		// min-height: 100vh;
		height: 100vh;
		background-image: url('/img/mobnav/bg.jpg');
		background-repeat: no-repeat;
		background-size: cover;
		// background-position: top;

		width: 100%;
		position: fixed;
		// position: absolute;
		overflow: auto;
		top: 0;
		z-index: 9;
		left: -100%;

		transition: left 0.3s ease 0s;

		&.active {
			left: 0;
		}
		/* .mobnav__nav */
		&__nav {
			flex: 1;
			display: flex;
			flex-direction: column;
			padding: rem(10) 0;
		}

		/* .mobnav__button */
		&__button {
			color: #fff;
			font-size: rem(20);
			line-height: math.div(32, 20);
			font-weight: 600;
			text-transform: uppercase;
			border-bottom: 1px solid rgba(255, 255, 255, 0.14);

			padding: rem(5) 0;
			transition: border-color 0.3s ease 0s;

			&:hover {
				border-color: #fff;
			}
		}

		/* .mobnav__footer */
		&__footer {
			color: #fff;
		}

		&__container {
			display: flex;
			flex-direction: column;
			justify-content: center;
			text-align: center;
		}
		/* .mobnav__call */
		&__call {
			align-self: center;
			color: #154987;
			font-size: rem(18);
			font-weight: 700;
			text-transform: uppercase;
			border-radius: rem(20);
			line-height: math.div(40, 18);
			letter-spacing: 0.5px;
			box-shadow: 0 5px 38px rgba(255, 255, 255, 0.3);
			background-color: #fff;
			padding: 0 rem(20);
			margin-bottom: rem(15);
		}
		/* .mobnav__info */
		&__info {
			font-size: rem(14);
			line-height: 1.3;
			letter-spacing: 0.9px;
			opacity: 0.6;
		}
		/* .mobnav__phone */
		&__phone {
			// color: #fff;
			color: inherit;
			font-size: rem(22);
			line-height: math.div(36, 26);
			font-weight: 800;
		}
		/* .mobnav__date */
		&__date {
			font-size: rem(14);
			// color: #fff;
		}
	}
</style>
