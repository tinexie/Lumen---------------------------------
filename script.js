const burger = document.querySelector('.burger');
const navigation = document.querySelector('.navigation');
const menuLinks = document.querySelectorAll('.navigation a');
const phoneInput = document.querySelector('input[name="phone"]');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navigation.classList.toggle('active');
});

menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        navigation.classList.remove('active');
    });
});

if (phoneInput) {
    phoneInput.addEventListener('input', function () {
        this.value = this.value.replace(/[^0-9+() -]/g, '');
    });
}