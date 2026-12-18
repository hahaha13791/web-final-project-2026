// ========== Flatpickr: 희망 수령일 ==========
// 제작 기간 때문에 오늘부터 21일 이후 날짜만 고를 수 있게 막기
flatpickr('#date', {
    locale: 'ko',
    dateFormat: 'Y-m-d',
    minDate: new Date().fp_incr(21),
    disableMobile: true,
});

// ========== 폼 검증 ==========
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const phoneInput = document.querySelector('#phone');
const typeSelect = document.querySelector('#type');
const dateInput = document.querySelector('#date');
const messageInput = document.querySelector('#message');
const agreeInput = document.querySelector('#agree');

const nameGroup = document.querySelector('#name-group');
const emailGroup = document.querySelector('#email-group');
const phoneGroup = document.querySelector('#phone-group');
const typeGroup = document.querySelector('#type-group');
const dateGroup = document.querySelector('#date-group');
const messageGroup = document.querySelector('#message-group');
const agreeGroup = document.querySelector('#agree-group');

// 형식 검사용 정규식
const namePattern = /^.{2,}$/;                       // 2자 이상
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;   // 아이디@도메인.주소
const phonePattern = /^010-\d{4}-\d{4}$/;            // 010-0000-0000
const messagePattern = /^[\s\S]{20,}$/;              // 줄바꿈 포함 20자 이상

// 에러 보이기: 칸에 .error를 붙이고 메시지 글자 바꾸기
function showError(group, message) {
    group.classList.add('error');
    group.querySelector('.error-msg').textContent = message;
}

// 에러 숨기기: .error 떼기
function hideError(group) {
    group.classList.remove('error');
}

const submitBtn = document.querySelector('.btn-submit');
const successModal = document.querySelector('#success-modal');
const successName = document.querySelector('.success-name');
const confirmBtn = document.querySelector('.modal-confirm');

submitBtn.addEventListener('click', function () {
    let isValid = true;

    // 이름
    if (nameInput.value === '') {
        showError(nameGroup, '이름을 입력해 주세요.');
        isValid = false;
    } else if (namePattern.test(nameInput.value) === false) {
        showError(nameGroup, '이름은 2자 이상 입력해 주세요.');
        isValid = false;
    } else {
        hideError(nameGroup);
    }

    // 이메일
    if (emailInput.value === '') {
        showError(emailGroup, '이메일을 입력해 주세요.');
        isValid = false;
    } else if (emailPattern.test(emailInput.value) === false) {
        showError(emailGroup, '이메일 형식이 올바르지 않습니다. 예) rusty@star.com');
        isValid = false;
    } else {
        hideError(emailGroup);
    }

    // 연락처 (선택: 입력했을 때만 형식 검사)
    if (phoneInput.value === '') {
        hideError(phoneGroup);
    } else if (phonePattern.test(phoneInput.value) === false) {
        showError(phoneGroup, '010-0000-0000 형식으로 입력해 주세요.');
        isValid = false;
    } else {
        hideError(phoneGroup);
    }

    // 의뢰 유형
    if (typeSelect.value === '') {
        showError(typeGroup, '의뢰 유형을 선택해 주세요.');
        isValid = false;
    } else {
        hideError(typeGroup);
    }

    // 희망 수령일 (21일 이후 제한은 Flatpickr가 담당)
    if (dateInput.value === '') {
        showError(dateGroup, '희망 수령일을 선택해 주세요.');
        isValid = false;
    } else {
        hideError(dateGroup);
    }

    // 요청 사항
    if (messageInput.value === '') {
        showError(messageGroup, '요청 사항을 입력해 주세요.');
        isValid = false;
    } else if (messagePattern.test(messageInput.value) === false) {
        showError(messageGroup, '요청 사항은 20자 이상 입력해 주세요.');
        isValid = false;
    } else {
        hideError(messageGroup);
    }

    // 개인정보 동의
    if (agreeInput.checked === false) {
        showError(agreeGroup, '개인정보 수집에 동의해 주세요.');
        isValid = false;
    } else {
        hideError(agreeGroup);
    }

    // 모두 통과하면 성공 모달 열기 (실제 전송 없음)
    if (isValid === true) {
        successName.textContent = nameInput.value;
        successModal.classList.add('open');
    }
});

// 성공 모달의 확인 버튼 (closeModal은 common.js에 있음)
confirmBtn.addEventListener('click', closeModal);
