<script setup lang="ts"></script>

<template>
	<footer class="footer">
		<div class="container">
			<hr />
			<div class="footer__inner">
				<div class="footer-main">
					<ul class="footer-main__menu menu">
						<li>
							<NuxtLink to="/contacts">КОНТАКТЫ</NuxtLink>
						</li>
						<li>
							<NuxtLink to="#">УСЛОВИЯ ПОКУПКИ</NuxtLink>
						</li>
						<li>
							<NuxtLink to="#">ДОСТАВКА И ВОЗВРАТ</NuxtLink>
						</li>
					</ul>

					<div class="footer-main__form footer-form">
						<UITheInput variant="black" placeholder="Ваш email для акций и предложений" />
						<button>
							<Icon name="icons:arrow-btn" size="10px" />
						</button>
					</div>
				</div>
				<div class="footer-sub">
					<p>© {{ new Date().getFullYear() }} Shoppe</p>
					<ul class="social">
						<li>
							<NuxtLink to="#"><Icon name="icons:twitter" size="20px" /></NuxtLink>
						</li>
						<li>
							<NuxtLink to="#"><Icon name="icons:instagram" size="20px" /></NuxtLink>
						</li>
						<li>
							<NuxtLink to="#"><Icon name="icons:facebook" size="20px" /></NuxtLink>
						</li>
					</ul>
				</div>
			</div>
		</div>
	</footer>
</template>

<style scoped lang="scss">
.footer {
	hr {
		margin-bottom: 30px;
		border: none;
		border-top: 1px solid var(--gray);
		height: 1px;
	}

	//.footer__inner
	&__inner {
		display: flex;
		flex-direction: column;
		gap: 50px;
	}
}
.footer-main,
.footer-sub {
	display: flex;
	align-items: center;
	justify-content: space-between;
	flex-wrap: wrap;
	gap: 20px;
}

.footer-form {
	position: relative;
	position: relative;
	max-width: 400px;
	width: 100%;

	input {
		max-width: 400px;
		width: 100%;
	}
	button {
		position: absolute;
		right: 0;
		top: 50%;
		transform: translateY(-50%);
		background: none;
		border: none;
		outline: none;
	}
}
.menu {
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 30px;

	li {
		a {
			display: flex;
			font-weight: 400;
			font-size: 16px;
			line-height: 169%;
			color: var(--dark-gray);
			text-decoration: none;
			transition: 0.3s ease;

			&:hover {
				color: var(--accent);
			}
		}
	}
}

.social {
	display: flex;
	align-items: center;
	gap: 30px;

	a {
		color: var(--dark-gray);
		transition: 0.3s ease;

		&:hover {
			color: var(--accent);
		}
	}
}
</style>
