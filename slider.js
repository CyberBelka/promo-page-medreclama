(function () {
    const sliderEl = document.querySelector('.js-specialists-slider');
    if (!sliderEl) return;

    const wrapper = sliderEl.querySelector('.swiper-wrapper');
    const realSlidesCount = wrapper.querySelectorAll(':scope > .swiper-slide').length;

    const currentPageEl = sliderEl.querySelector('.js-current-page');
    const totalPagesEl = sliderEl.querySelector('.js-total-pages');

    let swiper;

    function updateCounter() {
        if (!swiper) return;

        const slidesPerView = Number(swiper.params.slidesPerView) || 1;
        const total = Math.ceil(realSlidesCount / slidesPerView);
        const current = Math.floor(swiper.realIndex / slidesPerView) + 1;

        if (currentPageEl) currentPageEl.textContent = Math.min(current, total);
        if (totalPagesEl) totalPagesEl.textContent = total;
    }

    swiper = new Swiper(sliderEl, {
        slidesPerView: 2,
        slidesPerGroup: 2,
        spaceBetween: 20,
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },
        on: {
            init: updateCounter,
            slideChange: updateCounter,
            resize: () => requestAnimationFrame(updateCounter),
        },
    });
})();