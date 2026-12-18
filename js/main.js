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

// ========== 상품 상세 모달 ==========
const productModal = document.querySelector('#product-modal');
const modalName = document.querySelector('.modal-name');
const modalPrice = document.querySelector('.modal-price');
const modalDesc = document.querySelector('.modal-desc');
const modalSize = document.querySelector('.modal-size');
const modalHeart = document.querySelector('.modal-heart');
const cards = document.querySelectorAll('.product-card');

cards.forEach(function (card) {
    card.addEventListener('click', function () {
        // 누른 카드 안의 글자를 모달로 옮기기
        modalName.textContent = card.querySelector('.product-name').textContent;
        modalPrice.textContent = card.querySelector('.product-price').textContent;
        modalDesc.textContent = card.querySelector('.product-desc').textContent;
        modalSize.textContent = card.querySelector('.product-size').textContent;
        modalHeart.textContent = card.querySelector('.product-heart').textContent;

        productModal.classList.add('open');
    });
});

// ========== FAQ 아코디언 (하나만 열기) ==========
const faqItems = document.querySelectorAll('.accordion-item');

faqItems.forEach(function (item) {
    const btn = item.querySelector('.accordion-btn');

    btn.addEventListener('click', function () {
        if (item.classList.contains('open')) {
            // 열려 있던 항목을 다시 누르면 닫기
            item.classList.remove('open');
        } else {
            // 다른 항목은 모두 닫고, 누른 항목만 열기
            faqItems.forEach(function (other) {
                other.classList.remove('open');
            });
            item.classList.add('open');
        }
    });
});
