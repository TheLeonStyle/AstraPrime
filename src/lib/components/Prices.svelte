<script>
	import { activeCallback } from '$lib/stores';

	import { onMount } from 'svelte';
	import { register } from 'swiper/element/bundle';
	register();

	// Переменные для хранения ссылок на слайдеры и кнопки управления
	let sliderFirst, sliderSecond, sliderThird;
	let slideFirstPrev, slideFirstNext, slideSecondPrev, slideSecondNext, slideThirdPrev, slideThirdNext;

	// Точки останова для адаптивности (breakpoints): Определены для разных экранов (991px, 767px, 320px) для изменения количества видимых слайдов
	const breakpoints = JSON.stringify({
		991: { slidesPerView: 3, spaceBetween: 20 },
		767: { slidesPerView: 2, spaceBetween: 10, autoplay: false },
		320: { slidesPerView: 1 }
	});

	// Закрытие модального окна
	const closeCallback = () => activeCallback.activate();

	onMount(() => {
		sliderFirst = document.querySelector('.first-slider');
		sliderSecond = document.querySelector('.second-slider');
		sliderThird = document.querySelector('.third-slider');

		if (sliderFirst && sliderSecond && sliderThird) {
			slideFirstPrev = () => sliderFirst.swiper.slidePrev();
			slideFirstNext = () => sliderFirst.swiper.slideNext();

			slideSecondPrev = () => sliderSecond.swiper.slidePrev();
			slideSecondNext = () => sliderSecond.swiper.slideNext();

			slideThirdPrev = () => sliderThird.swiper.slidePrev();
			slideThirdNext = () => sliderThird.swiper.slideNext();

			// Применение точек останова к каждому слайдеру
			[sliderFirst, sliderSecond, sliderThird].forEach((slider) => {
				slider.swiper.params.breakpoints = JSON.parse(slider.dataset.breakpoints);
				slider.swiper.update();
			});
		}
	});
</script>

<section class="prices" id="prices">
	<div class="prices__container">
		<div class="prices__wrapper">
			<h3 class="prices__text">Стоимость ремонта стиральной машины</h3>

			<div class="prices__slider">
				<swiper-container
					slides-per-view="3"
					space-between="20"
					loop="true"
					autoplay={{ delay: 3000, disableOnInteraction: false }}
					data-breakpoints={breakpoints}
					lazy
					class="prices__items first-slider"
					aria-label="Цены на ремонт стиральных машин">
					<swiper-slide class="prices__item" aria-label="Не включается - от 880 ₽">
						<h6 class="prices__title">Не включается</h6>
						<p class="prices__subtitle">
							Сломался датчик воды, электронный модуль, электродвигатель барабана, вышел из строя тахогенератор
						</p>
						<button class="prices__button" on:click={closeCallback}>от 880 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Не отжимает - от 630 ₽">
						<h6 class="prices__title">Не отжимает</h6>
						<p class="prices__subtitle">
							Сломался датчик воды, электронный модуль, электродвигатель барабана, вышел из строя тахогенератор
						</p>
						<button class="prices__button" on:click={closeCallback}>от 630 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Не сливает - от 500 ₽">
						<h6 class="prices__title">Не сливает</h6>
						<p class="prices__subtitle">
							В системе возник засор, «Сгорел» насос (помпа), электронный модуль, неисправен датчик уровня воды.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 500 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Не заливает воду - от 500 ₽">
						<h6 class="prices__title">Не заливает воду</h6>
						<p class="prices__subtitle">
							Засор во впускном клапане, электронный клапан подачи воды «сгорел», электронный модуль, неисправен датчик
							воды
						</p>
						<button class="prices__button" on:click={closeCallback}>от 500 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Не греет воду - от 750 ₽">
						<h6 class="prices__title">Не греет воду</h6>
						<p class="prices__subtitle">
							Засор во впускном клапане, электронный клапан подачи воды «сгорел», электронный модуль, неисправен датчик
							воды
						</p>
						<button class="prices__button" on:click={closeCallback}>от 750 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Выбивает автомат - от 750 ₽">
						<h6 class="prices__title">Выбивает автомат</h6>
						<p class="prices__subtitle">
							Неисправность ТЭНа, электронный модуль, неисправность двигателя стиральной машины, сетевой фильтр
						</p>
						<button class="prices__button" on:click={closeCallback}>от 750 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Не закрывается люк - от 800 ₽">
						<h6 class="prices__title">Не закрывается люк</h6>
						<p class="prices__subtitle">
							Сломалась ручка на дверце люка, Неисправно устройство блокировки люка, Вышел из строя интеллектуальный
							модуль.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 800 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Не вращается барабан - от 500 ₽">
						<h6 class="prices__title">Не вращается барабан</h6>
						<p class="prices__subtitle">
							Неисправность ремня, неисправность электронного модуля, неисправность электродвигателя.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 500 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Сильно вибрирует - от 650 ₽">
						<h6 class="prices__title">Сильно вибрирует</h6>
						<p class="prices__subtitle">
							Неисправность амортизатора или демпфера, неисправность пружин, неисправность противовеса, подшипники.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 650 ₽</button>
					</swiper-slide>
				</swiper-container>
				<button on:click={slideFirstPrev} class="prices__nav prev" aria-label="Предыдущий слайд">
					<svg viewBox="0 0 330 330" aria-hidden="true">
						<path
							d="M250.606,154.389l-150-149.996c-5.857-5.858-15.355-5.858-21.213,0.001
c-5.857,5.858-5.857,15.355,0.001,21.213l139.393,139.39L79.393,304.394c-5.857,5.858-5.857,15.355,0.001,21.213
C82.322,328.536,86.161,330,90,330s7.678-1.464,10.607-4.394l149.999-150.004c2.814-2.813,4.394-6.628,4.394-10.606
C255,161.018,253.42,157.202,250.606,154.389z" />
					</svg>
				</button>
				<button on:click={slideFirstNext} class="prices__nav next" aria-label="Следующий слайд">
					<svg viewBox="0 0 330 330" aria-hidden="true">
						<path
							d="M250.606,154.389l-150-149.996c-5.857-5.858-15.355-5.858-21.213,0.001
c-5.857,5.858-5.857,15.355,0.001,21.213l139.393,139.39L79.393,304.394c-5.857,5.858-5.857,15.355,0.001,21.213
C82.322,328.536,86.161,330,90,330s7.678-1.464,10.607-4.394l149.999-150.004c2.814-2.813,4.394-6.628,4.394-10.606
C255,161.018,253.42,157.202,250.606,154.389z" />
					</svg>
				</button>
			</div>
		</div>

		<div class="prices__wrapper">
			<h3 class="prices__text">Стоимость ремонта холодильников</h3>

			<div class="prices__slider">
				<swiper-container
					slides-per-view="3"
					space-between="20"
					loop="true"
					autoplay={{ delay: 3000, disableOnInteraction: false, reverseDirection: true }}
					data-breakpoints={breakpoints}
					lazy
					class="prices__items second-slider"
					aria-label="Цены на ремонт холодильников">
					<swiper-slide class="prices__item" aria-label="Не морозит, не холодит - от 1280 ₽">
						<h6 class="prices__title">Не морозит, не холодит</h6>
						<p class="prices__subtitle">
							Неисправен компрессор, утечка хладагента, засор в системе, сбой в работе термостата.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 1280 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Перемораживает - от 1100 ₽">
						<h6 class="prices__title">Перемораживает</h6>
						<p class="prices__subtitle">
							Неисправность датчика температуры, сбой работы термостата, неправильная работа заслонки подачи воздуха.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 1100 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Не включается - от 900 ₽">
						<h6 class="prices__title">Не включается</h6>
						<p class="prices__subtitle">
							Неисправен пусковой реле, сгорел компрессор, проблемы с электропроводкой, поломка блока управления.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 900 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Не выключается - от 900 ₽">
						<h6 class="prices__title">Не выключается</h6>
						<p class="prices__subtitle">
							Неисправность термодатчика, проблемы с блоком управления, замыкание в электропроводке.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 900 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Сильно шумит - от 980 ₽">
						<h6 class="prices__title">Сильно шумит</h6>
						<p class="prices__subtitle">
							Износ вентилятора, поломка компрессора, неисправные амортизаторы, проблема с уплотнителями.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 980 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Намерзает лед - от 1200 ₽">
						<h6 class="prices__title">Намерзает лед</h6>
						<p class="prices__subtitle">
							Неисправность датчика разморозки, засор в системе отвода воды, сбой работы терморегулятора.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 1200 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Протекает - от 1000 ₽">
						<h6 class="prices__title">Протекает</h6>
						<p class="prices__subtitle">
							Засор в дренажной системе, повреждение уплотнителя, неисправен сливной насос.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 1000 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Не работает морозилка - от 1300 ₽">
						<h6 class="prices__title">Не работает морозилка</h6>
						<p class="prices__subtitle">
							Неисправен компрессор, утечка фреона, сбой работы терморегулятора, неисправен вентилятор.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 1300 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Выбивает автомат - от 1400 ₽">
						<h6 class="prices__title">Выбивает автомат</h6>
						<p class="prices__subtitle">
							Короткое замыкание в проводке, неисправен компрессор, поломка блока управления или ТЭНа.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 1400 ₽</button>
					</swiper-slide>
				</swiper-container>
				<button on:click={slideSecondPrev} class="prices__nav prev" aria-label="Предыдущий слайд">
					<svg viewBox="0 0 330 330" aria-hidden="true">
						<path
							d="M250.606,154.389l-150-149.996c-5.857-5.858-15.355-5.858-21.213,0.001
c-5.857,5.858-5.857,15.355,0.001,21.213l139.393,139.39L79.393,304.394c-5.857,5.858-5.857,15.355,0.001,21.213
C82.322,328.536,86.161,330,90,330s7.678-1.464,10.607-4.394l149.999-150.004c2.814-2.813,4.394-6.628,4.394-10.606
C255,161.018,253.42,157.202,250.606,154.389z" />
					</svg>
				</button>
				<button on:click={slideSecondNext} class="prices__nav next" aria-label="Следующий слайд">
					<svg viewBox="0 0 330 330" aria-hidden="true">
						<path
							d="M250.606,154.389l-150-149.996c-5.857-5.858-15.355-5.858-21.213,0.001
c-5.857,5.858-5.857,15.355,0.001,21.213l139.393,139.39L79.393,304.394c-5.857,5.858-5.857,15.355,0.001,21.213
C82.322,328.536,86.161,330,90,330s7.678-1.464,10.607-4.394l149.999-150.004c2.814-2.813,4.394-6.628,4.394-10.606
C255,161.018,253.42,157.202,250.606,154.389z" />
					</svg>
				</button>
			</div>
		</div>

		<div class="prices__wrapper">
			<h3 class="prices__text">Стоимость ремонта сплит-систем</h3>

			<div class="prices__slider">
				<swiper-container
					slides-per-view="3"
					space-between="20"
					loop="true"
					autoplay={{ delay: 3000, disableOnInteraction: false }}
					data-breakpoints={breakpoints}
					lazy
					class="prices__items third-slider"
					aria-label="Цены на ремонт сплит-систем">
					<swiper-slide class="prices__item" aria-label="Не включается - от 1000 ₽">
						<h6 class="prices__title">Не включается</h6>
						<p class="prices__subtitle">
							Неисправность пускового реле, поломка блока управления, повреждение электропроводки, проблемы с
							компрессором.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 1000 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Не охлаждает - от 1200 ₽">
						<h6 class="prices__title">Не охлаждает</h6>
						<p class="prices__subtitle">
							Утечка хладагента, неисправность компрессора, засор фильтров, проблемы с вентилятором внутреннего блока.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 1200 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Посторонний запах - от 700 ₽">
						<h6 class="prices__title">Посторонний запах</h6>
						<p class="prices__subtitle">
							Засорение фильтров или испарителя, загрязнение дренажной системы, образование плесени во внутреннем блоке.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 700 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Нет обогрева - от 980 ₽">
						<h6 class="prices__title">Нет обогрева</h6>
						<p class="prices__subtitle">
							Неисправен режим обогрева, поломка реверсивного клапана, недостаток хладагента, неисправность компрессора.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 980 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Сильно шумит - от 900 ₽">
						<h6 class="prices__title">Сильно шумит</h6>
						<p class="prices__subtitle">
							Износ подшипников вентилятора, засорение лопастей вентилятора, поломка компрессора, неправильная установка
							блоков.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 900 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Не работают режимы - от 780 ₽">
						<h6 class="prices__title">Не работают режимы</h6>
						<p class="prices__subtitle">
							Сбой в блоке управления, неисправность пульта дистанционного управления, проблемы с термодатчиком.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 780 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Не принимает сигнал с пульта управления - от 600 ₽">
						<h6 class="prices__title">Не принимает сигнал с пульта управления</h6>
						<p class="prices__subtitle">
							Неисправность приемника сигнала, разряд батареек в пульте, сбой в блоке управления.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 600 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Нет индикации - от 1180 ₽">
						<h6 class="prices__title">Нет индикации</h6>
						<p class="prices__subtitle">
							Неисправен блок индикации, повреждение электропроводки, сбой работы блока управления.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 1180 ₽</button>
					</swiper-slide>

					<swiper-slide class="prices__item" aria-label="Сам отключается - от 980 ₽">
						<h6 class="prices__title">Сам отключается</h6>
						<p class="prices__subtitle">
							Перегрев компрессора, засорение фильтров, неисправность блока управления, проблемы с электропитанием.
						</p>
						<button class="prices__button" on:click={closeCallback}>от 980 ₽</button>
					</swiper-slide>
				</swiper-container>
				<button on:click={slideThirdPrev} class="prices__nav prev" aria-label="Предыдущий слайд">
					<svg viewBox="0 0 330 330" aria-hidden="true">
						<path
							d="M250.606,154.389l-150-149.996c-5.857-5.858-15.355-5.858-21.213,0.001
c-5.857,5.858-5.857,15.355,0.001,21.213l139.393,139.39L79.393,304.394c-5.857,5.858-5.857,15.355,0.001,21.213
C82.322,328.536,86.161,330,90,330s7.678-1.464,10.607-4.394l149.999-150.004c2.814-2.813,4.394-6.628,4.394-10.606
C255,161.018,253.42,157.202,250.606,154.389z" />
					</svg>
				</button>
				<button on:click={slideThirdNext} class="prices__nav next" aria-label="Следующий слайд">
					<svg viewBox="0 0 330 330" aria-hidden="true">
						<path
							d="M250.606,154.389l-150-149.996c-5.857-5.858-15.355-5.858-21.213,0.001
c-5.857,5.858-5.857,15.355,0.001,21.213l139.393,139.39L79.393,304.394c-5.857,5.858-5.857,15.355,0.001,21.213
C82.322,328.536,86.161,330,90,330s7.678-1.464,10.607-4.394l149.999-150.004c2.814-2.813,4.394-6.628,4.394-10.606
C255,161.018,253.42,157.202,250.606,154.389z" />
					</svg>
				</button>
			</div>
		</div>
	</div>
</section>

<style lang="scss">
	.prices {
		@include adaptiveValue('margin-bottom', 50, 20, 767, 320, 1);
		/* .prices__container */
		&__container {
			padding: 0 rem(30);
			@media (max-width: $mobileSmall) {
				padding: 0 rem(15);
			}
		}
		/* .prices__wrapper */
		&__wrapper {
			margin-bottom: rem(20);
		}
		/* .prices__text */
		&__text {
			display: flex;
			align-items: center;

			@include adaptiveValue('font-size', 36, 28, 767, 320, 1);
			font-weight: 700;
			color: #11417a;
			@include adaptiveValue('margin-bottom', 40, 15, 767, 320, 1);

			@media (max-width: $tablet) {
				line-height: 1;
			}

			&:before {
				content: '';
				display: inline-block;
				width: rem(80);
				height: rem(6);
				border-radius: rem(33);
				background-color: #11417a;
				margin-right: rem(20);

				@media (max-width: $tablet) {
					display: none;
				}
			}
		}
		&__slider {
			position: relative;
		}
		/* .prices__items */
		&__items {
			// display: grid;
			// grid-template-columns: repeat(3, 1fr);
			// gap: rem(20);
			// margin-bottom: rem(20);
		}
		/* .prices__item */
		&__item {
			display: flex;
			flex-direction: column;
			height: auto;
			// max-height: rem(280);

			padding: rem(35) rem(30);
			background-color: #ffffff;
			border-radius: rem(14);
			// box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
			@media (max-width: $mobileSmall) {
				padding: rem(35) rem(40);
			}
		}
		/* .prices__title */
		&__title {
			color: #007bff;
			@include adaptiveValue('font-size', 24, 20, 767, 320, 1);
			font-weight: 600;
			margin-bottom: rem(10);
		}
		/* .prices__subtitle */
		&__subtitle {
			flex: 1;
			@include adaptiveValue('font-size', 18, 16, 767, 320, 1);
			color: #666666;
			margin-bottom: rem(20);
		}
		/* .prices__button */
		&__button {
			align-self: flex-start;
			padding: rem(10) rem(10);
			background-color: #007bff;
			color: #ffffff;
			font-size: rem(16);
			font-weight: 600;
			border-radius: rem(30);
			transition: background-color 0.3s;

			&:after {
				content: '→';
				padding-left: rem(5);
				transition: padding-left 0.3s ease 0s;
			}

			&:hover {
				background-color: #0056b3;
				&:after {
					padding-left: rem(10);
				}
			}
		}

		&__nav {
			width: rem(35);
			height: rem(35);
			background-color: #007bff;
			border-radius: 50%;
			padding: rem(8);

			position: absolute;
			top: 50%;
			transform: translateY(-50%);
			z-index: 5;

			transition: background-color 0.3s ease 0s;

			&.prev {
				left: rem(-15);
				transform: translateY(-50%) rotate(-180deg);
				@media (max-width: $mobileSmall) {
					left: rem(-8);
				}
			}
			&.next {
				right: rem(-15);
				@media (max-width: $mobileSmall) {
					right: rem(-8);
				}
			}

			svg {
				fill: #ffffff;
			}

			@media (any-hover: hover) {
				&:hover {
					background-color: #0056b3;
				}
			}
		}
	}
</style>
