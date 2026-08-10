document.addEventListener('DOMContentLoaded', ()=> {
    const burger = document.querySelector('.burger');
const navigation = document.querySelector('.header__nav');

if (burger && navigation) {

    // Открытие / закрытие меню
    burger.addEventListener('click', () => {
        const isOpen = burger.classList.toggle('active');

        navigation.classList.toggle('active', isOpen);

        burger.setAttribute('aria-expanded', isOpen);

        document.body.classList.toggle('menu-open', isOpen);
    });


    // Закрытие меню при клике на пункт навигации
    const navigationLinks = navigation.querySelectorAll('a');

    navigationLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });


    // Закрытие по Escape
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu();
        }
    });


    // Закрытие при переходе с мобильной версии на десктопную
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });


    function closeMenu() {
        burger.classList.remove('active');
        navigation.classList.remove('active');

        burger.setAttribute('aria-expanded', 'false');

        document.body.classList.remove('menu-open');
    }
}
})