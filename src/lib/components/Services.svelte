<script>
	import { activeCallback } from '$lib/stores';
</script>

<section class="services" id="services">
	<div class="services__container">
		<h3 class="services__text">Наши услуги</h3>

		<ul class="services__items">
			<li class="services__item">
				<div class="services__icon washing">
					<img src="/img/services/washing.svg" alt="Ремонт стиральных машин" loading="lazy" />
				</div>
				<h5 class="services__title">Стиральная машина</h5>
				<p class="services__subtitle">
					Мы предлагаем профессиональный ремонт стиральных машин любой сложности. Помимо ремонта, наши специалисты
					занимаются установкой и диагностикой, чтобы ваша техника работала без сбоев.
				</p>
				<button
					class="services__button"
					aria-label="Заказать звонок по ремонту стиральной машины"
					on:click={() => activeCallback.activate()}>
					Заказать звонок
				</button>
			</li>
			<li class="services__item">
				<div class="services__icon fridge">
					<img src="/img/services/fridge.svg" alt="Ремонт холодильников" loading="lazy" />
				</div>
				<h5 class="services__title">Холодильник</h5>
				<p class="services__subtitle">
					Мы занимаемся ремонтом холодильников различных марок и моделей. В услуги также входят диагностика и установка
					новых холодильников, чтобы ваша техника служила долго и исправно.
				</p>
				<button
					class="services__button"
					aria-label="Заказать звонок по ремонту холодильника"
					on:click={() => activeCallback.activate()}>
					Заказать звонок
				</button>
			</li>
			<li class="services__item">
				<div class="services__icon">
					<img src="/img/services/conditioning.svg" alt="Ремонт сплит-систем" loading="lazy" />
				</div>
				<h5 class="services__title">Сплит-система</h5>
				<p class="services__subtitle">
					Наши мастера проводят качественный ремонт сплит-систем, включая диагностику неисправностей и полную установку
					оборудования. Мы обеспечиваем комфорт и надежную работу вашего климатического оборудования.
				</p>
				<button
					class="services__button"
					aria-label="Заказать звонок по ремонту сплит-системы"
					on:click={() => activeCallback.activate()}>
					Заказать звонок
				</button>
			</li>
		</ul>
	</div>
</section>

<style lang="scss">
	.services {
		@include adaptiveValue('margin-bottom', 50, 35, 991, 320, 1);
		&__container {
			background-color: #edeff3;
			box-shadow: 5px 0 80px rgba(166, 178, 198, 0.2);
			padding-top: rem(20);
			padding-bottom: rem(20);
		}

		&__text {
			// font-size: rem(40);
			@include adaptiveValue('font-size', 40, 30, 767, 320, 1);
			font-weight: 700;
			color: #11417a;
			text-align: center;

			// margin-bottom: rem(40);
			@include adaptiveValue('margin-bottom', 40, 20, 767, 320, 1);
		}

		&__items {
			display: flex;
			justify-content: space-around;
			flex-wrap: wrap;
			gap: rem(20);
		}

		&__item {
			flex: 1 1 31.948%;

			display: flex;
			flex-direction: column;

			background-color: #ffffff;
			border-radius: rem(15);
			padding: rem(20);
			box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
			transition:
				transform 0.3s,
				box-shadow 0.3s;

			@media (any-hover: hover) {
				&:hover {
					transform: translateY(-2px);
					box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
				}
			}

			@media (max-width: $mobile) {
				flex: 100%;
				text-align: center;
			}
		}

		&__icon {
			margin-bottom: rem(15);

			// Костыль
			&.washing {
				transform: translateX(-13px);
			}
			&.fridge {
				transform: translateX(-8px);
			}

			img {
				max-width: rem(60);
				height: auto;
			}
		}

		&__title {
			// font-size: rem(24);
			@include adaptiveValue('font-size', 24, 20, 767, 320, 1);
			font-weight: 600;
			margin-bottom: rem(10);
			color: #007bff;
		}

		&__subtitle {
			flex: 1;

			// font-size: rem(18);
			@include adaptiveValue('font-size', 18, 16, 767, 320, 1);
			line-height: 1.6;
			color: #666666;
			margin-bottom: rem(20);
		}

		&__button {
			align-self: flex-start;

			padding: rem(10) rem(20);
			background-color: #007bff;
			color: #ffffff;
			font-size: rem(16);
			font-weight: 600;
			border-radius: rem(5);
			transition: background-color 0.3s;

			&:hover {
				background-color: #0056b3;
			}

			@media (max-width: $mobile) {
				align-self: center;
			}
		}
	}
</style>
