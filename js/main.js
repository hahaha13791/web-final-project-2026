// ========== Swiper: 이번 달 신작 ==========
const swiper = new Swiper('.product-swiper', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 16,
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    // 화면 너비별 카드 개수: 모바일 1개 → 태블릿 2개 → PC 3개
    breakpoints: {
        768: { slidesPerView: 2, spaceBetween: 20 },
        1024: { slidesPerView: 3, spaceBetween: 24 },
    },
});
