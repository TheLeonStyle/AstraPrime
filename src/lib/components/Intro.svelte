<script>
	import { activeCallback } from '$lib/stores';
</script>

<section class="intro">
	<video autoplay loop muted class="intro__video" aria-hidden="true">
		<source src="video/intro.mp4" type="video/mp4" />
	</video>

	<div class="intro__container">
		<div class="intro__content">
			<p class="intro__suptitle">срочный ремонт и установка</p>
			<h1 class="intro__title">Бытовой техники</h1>
			<p class="intro__subtitle">в Астрахани и области</p>
		</div>

		<div class="intro__position left">
			<picture class="intro__image">
				<source srcset="img/intro/cartime.webp" type="image/webp" />
				<img src="img/intro/cartime.png" alt="Иконка доставки" />
			</picture>
			<p class="intro__text">Ремонт и установка в течение 1 дня по Астрахани и Астраханской области</p>
		</div>

		<div class="intro__position right">
			<p class="intro__text-sup">
				Быстро проконсультируем <span>и поможем решить ваш вопрос</span>
			</p>
			<a href="tel:89275619779" class="intro__phone" aria-label="Позвонить по номеру +7 (927) 561 97 79">
				+7 (927) 561 97 79
			</a>
			<button class="intro__button" aria-label="Позвоните мне" on:click={() => activeCallback.activate()}>
				Позвоните мне
			</button>
		</div>
	</div>
</section>

<style lang="scss">
	@use 'sass:math';
	.intro {
		min-height: 100vh;

		@media (max-width: $tablet) {
			position: relative;
			z-index: 2;
		}

		@media (max-width: em(1030)) {
			background-image: url('/img/intro/bgTablet.jpg');
			background-size: cover;
			background-position: top;
		}
		/* .intro__video */
		&__video {
			width: 100%;
			object-fit: cover;
			position: absolute;
			@include adaptiveValue('top', 0, -80, 1260, 1030, 1);
			z-index: -1;

			@media (max-width: em(1030)) {
				display: none;
			}
		}
		/* .intro__container */
		&__container {
			@media (min-width: $tablet) {
				position: relative;
				z-index: 2;
			}
			@include adaptiveValue('padding-top', 66, 56, 991, 767, 1);
			@include adaptiveValue('padding-bottom', 300, 150, 1260, 1030, 1);

			@media (max-width: em(1030)) {
				padding-bottom: rem(230);
			}
		}
		/* .intro__content */
		&__content {
			color: #ffffff;
			font-family: 'Magistral', sans-serif;
			text-align: center;

			position: relative;
			@include adaptiveValue('margin-top', 300, 150, 1260, 1030, 1);

			&::before {
				content: '';
				display: block;
				@include adaptiveValue('width', 420, 280, 1260, 991, 1);
				@include adaptiveValue('height', 420, 280, 1260, 991, 1);
				background-color: #154987;
				border-radius: 50%;

				position: absolute;
				z-index: -1;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
			}
		}
		/* .intro__suptitle */
		&__suptitle {
			color: #72a2ca;
			font-size: rem(14);
			@include adaptiveValue('font-size', 14, 12, 767, 320, 1);
			letter-spacing: rem(2.15);
		}
		/* .intro__title */
		&__title {
			@include adaptiveValue('font-size', 66, 42, 1260, 991, 1);
			@include adaptiveValue('font-size', 42, 26, 767, 320, 1);
			font-weight: 700;
			line-height: 1.32;
			text-transform: uppercase;
			text-shadow: 2px -1px 0px rgba(0, 0, 0, 0.6);
		}
		/* .intro__subtitle */
		&__subtitle {
			@include adaptiveValue('font-size', 40, 28, 1260, 991, 1);
			@include adaptiveValue('font-size', 28, 20, 767, 320, 1);
			line-height: 1.1;
			letter-spacing: rem(10);
			@media (max-width: $mobileSmall) {
				letter-spacing: rem(5);
			}
		}

		/* .intro__position */
		&__position {
			display: flex;
			flex-direction: column;
			@include adaptiveValue('width', 230, 200, 1030, 991, 1);

			position: absolute;

			&.left {
				@include adaptiveValue('top', 146, 100, 1260, 991, 1);
				left: rem(15);
				z-index: 1;

				@media (max-width: $tablet) {
					top: auto;
					bottom: rem(15);
				}

				@media (max-width: $mobileSmall) {
					display: none;
				}
			}

			&.right {
				@include adaptiveValue('top', 126, 100, 1030, 991, 1);
				right: rem(15);
				z-index: 1;

				@media (max-width: $tablet) {
					top: auto;
					bottom: rem(15);
					// display: none;
				}
			}
		}
		/* .intro__image */
		&__image {
			@include adaptiveValue('width', 95, 75, 1260, 991, 1);
			@include adaptiveValue('height', 95, 75, 1260, 991, 1);
			background-color: #1a559c;
			border-radius: 50%;

			display: flex;
			justify-content: center;
			align-items: center;
			margin-bottom: rem(15);
			source,
			img {
			}
		}
		/* .intro__text */
		&__text {
			color: #ffffff;
			font-weight: 600;
			@include adaptiveValue('font-size', 26, 20, 1260, 991, 1);

			line-height: 1.15;
			letter-spacing: 0;
		}
		/* .intro__text-sup */
		&__text-sup {
			color: #ffffff;
			font-size: rem(14);
			line-height: 1.3;
			letter-spacing: 0.9px;
			text-align: right;
			span {
				display: block;
			}
		}
		/* .intro__phone */
		&__phone {
			font-family: 'Magistral';
			font-weight: 700;
			@include adaptiveValue('font-size', 26, 22, 1030, 991, 1);
			color: #ffffff;
			text-align: right;
			align-self: flex-end;
		}
		/* .intro__button */
		&__button {
			align-self: flex-end;
			display: inline-block;
			font-weight: 800;
			font-size: rem(14);
			line-height: math.div(30, 14);
			color: #154987;
			background-color: #ffffff;
			border-radius: rem(20);
			text-transform: uppercase;
			@include adaptiveValue('padding-left', 16, 10, 1030, 991, 1);
			@include adaptiveValue('padding-right', 16, 10, 1030, 991, 1);
			transition: box-shadow 0.3s ease 0s;

			&:hover {
				box-shadow: 0 0px 38px rgba(255, 255, 255, 0.75);
				transition: box-shadow 0.3s ease 0s;
			}
		}
	}
</style>
