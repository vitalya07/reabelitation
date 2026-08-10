const reviewsSlider = new Swiper('.reviews__slider', {
    slidesPerView: 3,
    spaceBetween: 24,

    navigation: {
        nextEl: '.reviews__button--next',
        prevEl: '.reviews__button--prev',
    },

    pagination: {
        el: '.reviews__pagination',
        clickable: true,
    },

    breakpoints: {
        0: {
            slidesPerView: 1,
            spaceBetween: 15,
        },

        600: {
            slidesPerView: 2,
            spaceBetween: 20,
        },

        1000: {
            slidesPerView: 3,
            spaceBetween: 24,
        },
    },
});