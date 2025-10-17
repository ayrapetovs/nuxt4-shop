<script setup lang="ts"></script>

<template>
	<footer class="footer">
		<div class="container">
			<hr />
			<div class="footer__inner">
				<div class="footer--top">
					<ul class="menu">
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

					<div class="footer__form">
						<UITheInput variant="black" placeholder="Ваш email для акций и предложений" />
						<button>
							<Icon name="icons:arrow-btn" size="10px" />
						</button>
					</div>
				</div>
				<div class="footer--bottom">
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

<style scoped>
.footer hr {
	margin-bottom: 30px;
	border: none;
	border-top: 1px solid var(--gray);
	height: 1px;
}
.footer__inner {
	display: flex;
	flex-direction: column;
	gap: 50px;
}
.footer--top,
.footer--bottom {
	display: flex;
	align-items: center;
	justify-content: space-between;
	flex-wrap: wrap;
	gap: 20px;
}

.footer__form {
	position: relative;
	position: relative;
	max-width: 400px;
	width: 100%;
}
.footer__form input {
	max-width: 400px;
	width: 100%;
}

.footer__form button {
	position: absolute;
	right: 0;
	top: 50%;
	transform: translateY(-50%);
	background: none;
	border: none;
	outline: none;
}

.menu {
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 30px;
}

.menu li a {
	display: flex;
	font-weight: 400;
	font-size: 16px;
	line-height: 169%;
	color: var(--dark-gray);
	text-decoration: none;
	transition: 0.3s ease;
}

.menu li a:hover {
	color: var(--accent);
}

.social {
	display: flex;
	align-items: center;
	gap: 30px;
}

.social a {
	color: var(--dark-gray);
	transition: 0.3s ease;
}

.social a:hover {
	color: var(--accent);
}
</style>
