const stripe = Stripe('pk_test_51SEtFiHwGer4uR1dGZEfqzzmPcrQpo0uc3QErYOtTKWvMtmcSZwgaW37uWkBgGcK6YsoGpVq8XNm6DOgZ08N7obo00spZ9fvlw');
const paymentButton = document.querySelector('#paymentButton');

paymentButton.addEventListener('click', () => {
	console.log(sessionId);
 stripe.redirectToCheckout({
   sessionId: sessionId
 })
});