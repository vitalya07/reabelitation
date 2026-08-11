document.addEventListener('DOMContentLoaded', ()=> {
    const header = document.querySelector('.header');
    const hamburger = document.querySelector('.header__burger');

    console.log('dfdsf')

    hamburger.addEventListener('click', ()=> {
        header.classList.toggle('active');
    });
})
