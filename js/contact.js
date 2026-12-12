// ========== Flatpickr: 희망 수령일 ==========
// 제작 기간 때문에 오늘부터 21일 이후 날짜만 고를 수 있게 막기
flatpickr('#date', {
    locale: 'ko',
    dateFormat: 'Y-m-d',
    minDate: new Date().fp_incr(21),
    disableMobile: true,
});
