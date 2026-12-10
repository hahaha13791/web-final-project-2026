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
