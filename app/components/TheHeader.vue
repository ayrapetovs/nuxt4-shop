<script setup></script>
<template>
	<header class="header">
		<div class="container">
			<div class="header__inner">
				<div class="header__logo">
					<NuxtLink to="/">
						<Icon name="icons:logo" />
					</NuxtLink>
				</div>
				<div class="header__block">
					<ul>
						<li>
							<NuxtLink to="/catalog"> Магазин</NuxtLink>
						</li>
						<li>
							<NuxtLink to="/about"> О нас</NuxtLink>
						</li>
					</ul>

					<span class="separator">|</span>
					<ul>
						<li>
							<NuxtLink><Icon name="icons:search" size="20px" /></NuxtLink>
						</li>
						<li>
							<NuxtLink to="/cart"><Icon name="icons:cart" size="20px" /></NuxtLink>
						</li>
						<li>
							<NuxtLink to="/favorites"><Icon name="icons:wish" size="20px" /></NuxtLink>
						</li>
						<li>
							<NuxtLink to="/account"><Icon name="icons:lk" size="20px" /></NuxtLink>
						</li>
					</ul>
				</div>
			</div>
		</div>
	</header>
</template>

<style scoped lang="scss">
.header {
	margin-top: 48px;

	//.header__inner
	&__inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		border-bottom: 1px solid var(--gray);
	}

	//.header__block
	&__block {
		display: flex;
		align-items: center;
		gap: 60px;

		ul {
			display: flex;
			align-items: center;
			gap: 40px;

			&:nth-child(1) {
				a {
					display: block;
					font-weight: 400;
					font-size: 16px;
					line-height: 169%;
					color: var(--black);
					text-decoration: none;
					padding: 20px 0;
					position: relative;

					&:before {
						content: '';
						opacity: 0;
						width: 0;
						height: 1px;
						background-color: var(--black);
						transition: 0.3s ease;
						position: absolute;
						left: 0;
						bottom: 0;
					}

					&.router-link-active:before,
					&:hover:before {
						opacity: 1;
						width: 100%;
					}
				}
			}
		}
	}
}
</style>
