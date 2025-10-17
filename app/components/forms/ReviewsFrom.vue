<template>
	<div>
		<Form @submit="onSubmit" v-slot="{ errors }">
			<Field name="review" as="div" :rules="reviewRules" v-slot="{ field }">
				<UITheInput input="textarea" variant="gray" placeholder="Отзыв*" v-bind="field" />
				<p v-if="errors.review" class="error-text">{{ errors.review }}</p>
			</Field>

			<Field name="name" as="div" :rules="nameRules" v-slot="{ field }">
				<UITheInput input="input" variant="gray" placeholder="Ваше имя*" v-bind="field" />
				<p v-if="errors.name" class="error-text">{{ errors.name }}</p>
			</Field>

			<Field name="email" as="div" :rules="emailRules" v-slot="{ field }">
				<UITheInput input="input" variant="gray" placeholder="Ваш email" v-bind="field" />
				<p v-if="errors.email" class="error-text">{{ errors.email }}</p>
			</Field>

			<UITheButton color="primary" type="submit">Отправить</UITheButton>
		</Form>

		<!-- Успешное сообщение -->
		<p v-if="success" class="success-text">Спасибо за отзыв!</p>
	</div>
</template>

<script setup>
import { Form, Field } from 'vee-validate';
import * as yup from 'yup';

const success = ref(false);
const route = useRoute();
const emit = defineEmits(['review-submitted']);

const nameRules = yup.string().required('Имя обязательно');
const reviewRules = yup
	.string()
	.min(20, 'Отзыв должен содержать не менее 20 символов')
	.required('Отзыв обязателен');
const emailRules = yup.string().email('Введите корректный email').optional();

const onSubmit = async (values, { resetForm }) => {
	try {
		const productId = route.params.id;
		const res = await fetch(`http://localhost:3002/products/${productId}`);
		const product = await res.json();

		const newReview = {
			id: Date.now(),
			author: values.name,
			email: values.email || '',
			date: new Date().toLocaleDateString('ru-RU'),
			text: values.review,
		};

		let updatedReviews = [];

		if (product.reviews) {
			updatedReviews = product.reviews.concat(newReview);
		} else {
			updatedReviews = [newReview];
		}

		await fetch(`http://localhost:3002/products/${productId}`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ reviews: updatedReviews }),
		});

		success.value = true;
		resetForm();
		emit('review-submitted', newReview);
	} catch (err) {
		console.error('Ошибка при отправке отзыва:', err);
	}
};
</script>

<style lang="scss" scoped>
form {
	display: flex;
	flex-direction: column;
	gap: 40px;
}
.error-text {
	color: #e53935;
	font-size: 14px;
	margin: 4px 0 10px;
	position: absolute;
}

.success-text {
	color: #2e7d32;
	font-size: 15px;
	margin-top: 10px;
	position: absolute;
}
</style>
