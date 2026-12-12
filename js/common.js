// ========== 다크모드 토글 ==========
const themeBtn = document.querySelector('.theme-toggle');
const themeText = document.querySelector('.theme-text');

function toggleDarkMode() {
    // body에 dark-mode 클래스가 없으면 붙이고, 있으면 뗀다
    document.body.classList.toggle('dark-mode');

    // 지금 상태에 맞게 버튼 글자 바꾸기
    if (document.body.classList.contains('dark-mode')) {
        themeText.textContent = '라이트모드';
    } else {
        themeText.textContent = '다크모드';
    }
}

themeBtn.addEventListener('click', toggleDarkMode);

// ========== 모바일 햄버거 메뉴 ==========
const menuBtn = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
const navLinks = document.querySelectorAll('nav a');

menuBtn.addEventListener('click', function () {
    nav.classList.toggle('open');
});

// 메뉴 링크를 누르면 메뉴 닫기
navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        nav.classList.remove('open');
    });
});

// ========== 모달 닫기 (두 페이지 공통) ==========
const modals = document.querySelectorAll('.modal');
const closeBtns = document.querySelectorAll('.modal-close');

function closeModal() {
    modals.forEach(function (modal) {
        modal.classList.remove('open');
    });
}

closeBtns.forEach(function (btn) {
    btn.addEventListener('click', closeModal);
});
