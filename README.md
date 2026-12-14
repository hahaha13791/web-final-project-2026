# 기획서

**녹슨별 공방 (Rusty Star Workshop)**
> 녹슨 양철에 기름 한 방울, 가슴엔 태엽 심장. 다시 걷는 틴 로봇 공방

기초웹개발론 기말 프로젝트 · 반응형 가상 브랜드 웹사이트

---

## 1. 주제 · 브랜드명 · 타깃

### 주제
**쇼핑몰** — 핸드메이드 빈티지 틴 로봇 피규어 공방 (가상 브랜드)

### 브랜드명
**녹슨별 공방 (Rusty Star Workshop)**

> 숲속에서 녹슬어 멈춰 있던 양철 사내는 한 방울의 기름으로 다시 걸었고, 끝내 심장을 얻었다고 합니다.
> 녹슨별 공방은 그 이야기에서 시작했습니다. 녹슨 양철에 기름을 치고, 가슴에 작은 태엽 심장을 달아 다시 걷게 합니다.

『오즈의 마법사』(L. 프랭크 바움, 1900) 속 **양철나무꾼** 이야기를 오마주한 1인 핸드메이드 공방.
얇은 양철판을 자르고 두드려 만든 **태엽식 틴 로봇 피규어**를 소량 제작하고, 원하는 디자인으로 **주문 제작**도 받는다.

| 오마주 요소 | 원작 모티프 | 사이트 적용 |
|---|---|---|
| **태엽 심장** | 심장을 원했던 양철나무꾼 | 로봇 가슴의 하트 모양 태엽 열쇠, 상품 모달의 "심장 태엽" 스펙, About 이미지의 심장 박동 |
| **하트 로봇 로고** | 심장을 얻은 양철나무꾼 | 브랜드 심볼 |
| **노란 벽돌길** | 에메랄드 시티로 가는 길 | Process 섹션의 4단계를 노란 벽돌길로 연결 |
| **에메랄드 빛** | 에메랄드 시티 | 다크모드 포인트 컬러 |

> 원작 소설은 퍼블릭 도메인. 1939년 영화의 캐릭터 디자인·스틸컷은 사용하지 않고, 이야기만 오마주한다.

### 타깃
- 20~40대 성인 수집가 (레트로·빈티지 장난감에 관심 있는 사람)
- 특별한 선물을 찾는 사람 (집들이·기념일·책상 위 오브제)

### 톤 & 디자인
- 따뜻한 공방 분위기 · 레트로 · 손맛 (차갑고 네온 위주인 사이버펑크 느낌은 피함)
- 카피 말투: 공방 주인이 직접 말하는 듯한 짧은 존댓말
  예) "오늘도 작은 녀석 하나가 심장을 얻고 첫 걸음을 뗐습니다."
- 폰트 (Google Fonts): 제목 `Do Hyeon` · 본문 `Noto Sans KR`

| 역할 (CSS 변수) | 라이트 모드 · 낮의 공방 | 다크 모드 · 밤의 작업실 |
|---|---|---|
| 배경 `--bg` | `#F4EBDD` 크림 | `#1C1F24` 철판 그레이 |
| 표면 `--surface` | `#FFFFFF` | `#262A31` |
| 본문 `--text` | `#2B2A28` | `#EDE6DA` |
| 메인 `--primary` | `#5B8FA8` 틴 블루 | `#7FB2C9` |
| 포인트 `--accent` | `#C8453A` 로봇 레드 | `#E06454` |
| 보조 `--brass` | `#B08D57` 황동 | `#C9A66B` |
| 벽돌길 `--brick` | `#E2B93B` 노란 벽돌 | `#D9A92E` |
| 강조 `--emerald` | `#2F8F6A` | `#3FBF8C` 에메랄드 빛 |

![스타일 가이드](docs/style-guide.png)

---

## 2. 페이지 구성 (섹션 4개 이상)

**공통** — 헤더(로고 · GNB · 다크모드 토글 · 모바일 햄버거 버튼) / 푸터(공방 주소 · 영업시간 · SNS · 이미지 출처)
두 페이지는 서로 링크로 연결 (로고 → 메인, GNB "문의하기" → 문의 페이지)

### index.html (메인) — 섹션 5개, 섹션마다 다른 레이아웃

| # | 섹션 | 목적 | 레이아웃 |
|---|---|---|---|
| 1 | **Hero** | 첫인상 · 브랜드 한 줄 소개 · "주문 제작 의뢰" 버튼 | 전체 화면 배경 이미지 + 중앙 카피 |
| 2 | **About · 공방 이야기** | 브랜드 스토리 전달 | 2단 (이미지 + 텍스트) · 이미지 속 로봇 가슴에 심장 박동 애니메이션 |
| 3 | **New Arrivals · 이번 달 신작** | 대표 상품 소개 | Swiper 슬라이더 · 카드 클릭 시 상품 상세 모달 |
| 4 | **Process · 노란 벽돌길** | 핸드메이드 가치 강조 | 4단계 스텝 (설계 → 판금 → 도색 → 태엽 심장 달기) |
| 5 | **FAQ** | 주문 제작·배송·관리 안내 | 아코디언 (열고 닫기) |

> 섹션 3 아래에 "나만의 로봇을 주문하세요" 배너를 두어 문의 페이지로 연결

| PC | Mobile | Mobile 메뉴 열림 |
|---|---|---|
| ![메인 PC](docs/wire-main-pc.png) | ![메인 모바일](docs/wire-main-mobile.png) | ![모바일 메뉴](docs/wire-mobile-menu.png) |

### contact.html (주문 제작 의뢰)

| 항목 | 필수 | 입력 방식 | 검증 규칙 |
|---|---|---|---|
| 이름 | ✅ | text | 2자 이상 |
| 이메일 | ✅ | email | 이메일 형식 |
| 연락처 | - | tel | 입력한 경우 `010-0000-0000` 형식 |
| 의뢰 유형 | ✅ | select | 기존 모델 커스텀 / 완전 신규 제작 / 수리·복원 |
| 희망 수령일 | ✅ | Flatpickr 달력 | 오늘 기준 21일 이후만 선택 가능 (제작 기간) |
| 요청 사항 | ✅ | textarea | 20자 이상 |
| 개인정보 수집 동의 | ✅ | checkbox | 체크 필수 |

- 에러 메시지는 각 입력칸 바로 아래에 표시
- 검증을 통과하면 제출 성공 모달 표시 (실제 전송 없음)

| PC | Mobile |
|---|---|
| ![문의 PC](docs/wire-contact-pc.png) | ![문의 모바일](docs/wire-contact-mobile.png) |

---

## 3. 사용할 라이브러리와 이유

| 라이브러리 | 사용 위치 | 이유 |
|---|---|---|
| **Swiper** | 메인 · 신작 섹션 | 쇼윈도처럼 상품을 하나씩 넘겨 보는 경험. 모바일 스와이프 지원, 화면 크기별 카드 개수 조절 |
| **Flatpickr** | 문의 · 희망 수령일 | 주문 제작은 제작 기간이 필요해서 선택 가능한 최소 날짜를 제한해야 함. 기본 date input보다 제한과 표시를 다루기 쉬움 |

> Font Awesome(아이콘)·Google Fonts(폰트)는 라이브러리 요건 집계에서 제외

![Flatpickr 달력](docs/wire-flatpickr.png)

---

## 4. 필수 요건 배치 계획

| 요건 | 위치 | 계획 |
|---|---|---|
| 1. 반응형 | 두 페이지 전체 | 모바일 ~767px · 태블릿 768~1023px · PC 1024px~. 모바일에서 GNB → 햄버거 메뉴, 2단 → 1단, 스텝 가로 → 세로, 슬라이더 카드 3 → 2 → 1장 |
| 2. 다크모드 | 헤더 토글 (두 페이지 공통) | 토글 클릭 시 `body`에 클래스를 붙였다 떼어 CSS 변수 값을 교체. 다크모드에선 Hero 이미지 교체 + 에메랄드 포인트 컬러 + 로고를 채움 버전으로 교체 |
| 3. 모달 | 메인 신작 카드 / 문의 제출 성공 | 상품 상세 모달, 제출 성공 모달. 닫기(×) 버튼 · 확인 버튼으로 닫기 |
| 4. 폼 에러 확인 | contact.html | 필수 6개 · 이메일/연락처 형식, 칸별 에러 메시지 (날짜 범위는 Flatpickr로 제한) |
| 5. 라이브러리 | 메인(Swiper) · 문의(Flatpickr) | 3번 참고 |

| 다크모드 | 상품 상세 모달 | 제출 성공 모달 |
|---|---|---|
| ![다크모드](docs/wire-dark.png) | ![상품 모달](docs/wire-modal-product.png) | ![성공 모달](docs/wire-modal-success.png) |

---

## 5. 코드 설명

### 문항 1. JavaScript: 다크모드 토글 흐름

**① 이벤트 연결** — `js/common.js`에서 헤더의 다크모드 버튼(`.theme-toggle`)을 `themeBtn`, 버튼 안 글자(`.theme-text`)를 `themeText` 변수로 가져옵니다. `themeBtn`에 `click` 이벤트를 걸어 누르면 `toggleDarkMode` 함수가 실행되게 했습니다.

```js
const themeBtn = document.querySelector('.theme-toggle');
const themeText = document.querySelector('.theme-text');
...
themeBtn.addEventListener('click', toggleDarkMode);
```

**② 함수 동작 · ③ 클래스 추가·제거** — `toggleDarkMode`는 `classList.toggle('dark-mode')`로 `body`에 `dark-mode` 클래스가 없으면 붙이고 있으면 뗍니다. 이어서 `classList.contains('dark-mode')`로 현재 상태를 확인해 버튼 글자를 다크모드일 때 '라이트모드', 아닐 때 '다크모드'로 바꿉니다.

```js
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
```

**④ CSS로 색이 바뀌는 원리** — JS는 클래스만 바꾸고 색은 CSS에 있습니다. `css/common.css`의 `:root`에 색을 변수로 정해 두고, `body.dark-mode`에서 같은 변수 이름에 다른 값을 넣었습니다. `body`와 버튼·링크 등이 `var(--bg)`, `var(--text)`, `var(--point)`로 색을 쓰기 때문에, `body`에 클래스가 붙는 순간 변수 값이 바뀌어 색이 자동으로 바뀝니다.

```css
:root {
    --bg: #F4EBDD;
    ...
    --text: #2B2A28;
    ...
    --point: #C8453A;
}

body.dark-mode {
    --bg: #1C1F24;
    ...
    --text: #EDE6DA;
    ...
    --point: #3FBF8C;
}

body {
    background-color: var(--bg);
    ...
```

변수로 바꿀 수 없는 이미지는 `body.dark-mode` 선택자로 따로 교체했습니다.

```css
/* css/main.css — Hero 배경을 밤의 작업실 사진으로 */
body.dark-mode .hero {
    background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("../images/hero-dark.jpg");
}

/* css/common.css — 선화 로고 숨기고 채움 로고 보이기 */
body.dark-mode .logo .logo-light { display: none; }
body.dark-mode .logo .logo-dark { display: block; }
```

**흐름 요약**: `.theme-toggle` 클릭 → `toggleDarkMode()` 실행 → `body`에 `dark-mode` 클래스 토글 → `body.dark-mode`의 변수 값 적용 → 화면 색·이미지 변경

### 문항 2. HTML + CSS: 반응형 영역 — Process(노란 벽돌길) 섹션

**HTML 구조** (`index.html`) — `ol.steps` 안에 `li.step` 4개, 각 `li`는 아이콘(`span.step-icon`)과 글(`div.step-text`)로 되어 있습니다.

```html
<ol class="steps">
    <li class="step">
        <span class="step-icon"><i class="fa-solid fa-pen-ruler"></i></span>
        <div class="step-text">
            <p class="step-num">STEP 1</p>
            <h3>설계</h3>
            <p>종이 위에 몸통과 팔다리를 그리고 전개도를 만듭니다.</p>
        </div>
    </li>
    ... (STEP 2 판금 · STEP 3 도색 · STEP 4 태엽 심장 달기)
</ol>
```

**PC (기본)** — `.steps`가 `display: flex`라 `.step` 4개(각 `width: 25%`)가 가로 정렬 됩니다. `.step`은 `flex-direction: column`이라 아이콘 아래에 글이 오고 가운데 정렬됩니다. `.steps::before`가 아이콘 높이(`top: 38px`)에 가로 벽돌길(`height: 12px`, 위아래 점선)을 만들었습니다.

**모바일 — `@media (max-width: 767.98px)`** (`css/main.css`)

| 선택자 | 속성 | PC → 모바일 | 화면 변화 |
|---|---|---|---|
| `.steps` | `flex-direction` | (기본 `row`) → `column` | 4단계가 위에서 아래로 쌓임 |
| `.steps::before` | `top` / `bottom` | `38px` / 없음 → `0` / `0` | 벽돌길이 위에서 아래까지 이어짐 |
| | `left` / `right` | `12%` / `12%` → `38px` / `auto` | 아이콘 가운데 아래로 이동 |
| | `width` / `height` | 없음 / `12px` → `12px` / `auto` | 가로 띠 → 세로 띠 |
| | `border` | `border-top/bottom` 점선 → `border-left/right` 점선 | 세로 벽돌길에 맞게 점선 방향 변경 |
| `.step` | `flex-direction` | `column` → `row` | 아이콘 왼쪽, 글 오른쪽 |
| | `align-items` | `center` → `flex-start` | 아이콘과 글을 위쪽에 맞춤 |
| | `width` | `25%` → `100%` | 한 단계가 한 줄 전체 차지 |
| | `padding` | `0 12px` → `0` | 좌우 여백 제거 |
| | `margin-bottom` | 없음 → `32px` | 단계 사이 간격 |
| | `text-align` | `center` → `left` | 글 왼쪽 정렬 |
| `.step-icon` | `margin-bottom` / `margin-right` | `16px` / 없음 → `0` / `20px` | 아이콘 아래 간격 대신 오른쪽 간격 |

```css
@media (max-width: 767.98px) {
    ...
    /* Process: 가로 → 세로, 벽돌길도 세로로 */
    .steps { flex-direction: column; }
    .steps::before {
        top: 0;
        bottom: 0;
        left: 38px;
        right: auto;
        width: 12px;
        height: auto;
        border-top: none;
        border-bottom: none;
        border-left: 3px dashed var(--brass);
        border-right: 3px dashed var(--brass);
    }
    .step {
        flex-direction: row;
        align-items: flex-start;
        width: 100%;
        padding: 0;
        margin-bottom: 32px;
        text-align: left;
    }
    .step-icon { flex-shrink: 0; margin-bottom: 0; margin-right: 20px; }
}
```

**이유** — 좁은 화면에서 가로를 4칸으로 하면, 한 칸이 너무 좁아서 글이 여러 줄로 깨지게 됩니다. 따라서 세로로 세워서 위→아래 순서로 읽게 하고, 벽돌길도 같이 세로로 돌려 "길을 따라 내려가는" 느낌을 만들었습니다. 아이콘에 `flex-shrink: 0`을 줘서 글이 길어도 아이콘 원이 찌그러지지 않게 했습니다.

---

### 참고 · 폴더 구조 (예정)

```
/
├── index.html
├── contact.html
├── css/
│   ├── common.css     # reset, 라이트/다크 변수, 헤더·푸터
│   ├── main.css
│   └── contact.css
├── js/
│   ├── common.js      # 다크모드 토글, 햄버거 메뉴, 모달 닫기
│   ├── main.js        # Swiper, 상품 모달
│   └── contact.js     # Flatpickr, 폼 검증, 성공 모달
├── images/
│   ├── logo.svg       # 라이트모드 로고 (선화)
│   ├── logo_fill.svg  # 다크모드 로고 (채움)
│   ├── hero.jpg       # Hero 배경 · 라이트 (1920×1080)
│   ├── hero-dark.jpg  # Hero 배경 · 다크 (1920×1080)
│   ├── about.jpg      # About 이미지 (800×1000, 로봇 가슴이 심장 박동 위치)
│   └── robot-1~6.jpg  # 신작 카드·상품 모달 (800×800)
├── docs/              # 와이어프레임 이미지
└── README.md
```

### 참고 · 이미지 출처
- 상품·배경 이미지는 무료 라이선스 이미지([Unsplash](https://unsplash.com/license), [Burst](https://www.shopify.com/stock-photos/licenses))를 사용하고, 사이트에 맞게 직접 자르고 크기를 줄였다.
- 실존 브랜드 로고·포장·캐릭터가 보이는 이미지는 사용하지 않음 (가슴에 실제 상표가 찍힌 후보 사진은 제외함)

| 파일 | 사용 위치 | 사진 | 작가 · 출처 |
|---|---|---|---|
| `hero.jpg` | Hero (라이트) | [흰 배경에 선 틴 로봇 다섯 대](https://unsplash.com/photos/Ejcuhcdfwrs) | Eric Krull · Unsplash |
| `hero-dark.jpg` | Hero (다크) | [따뜻한 조명 속 초록 틴 로봇](https://unsplash.com/photos/2umO15jsZKM) | Phillip Glickman · Unsplash |
| `about.jpg` | About | [나무 테이블 위 회색 틴 로봇](https://unsplash.com/photos/8UeKnkYlfXs) | Theo · Unsplash |
| `robot-1.jpg` | 신작 카드 1 | [하늘색 틴 로봇](https://unsplash.com/photos/R4WCbazrD1g) | Emilipothèse · Unsplash |
| `robot-2.jpg` | 신작 카드 2 | [가슴에 시계가 달린 빨간 로봇](https://unsplash.com/photos/uL8rx9SeZQ0) | Martin Franco · Unsplash |
| `robot-3.jpg` | 신작 카드 3 | [분홍 배경의 빨간 로봇](https://unsplash.com/photos/unt3066GV-E) | aldi sigun · Unsplash |
| `robot-4.jpg` | 신작 카드 4 | [주황 조명 속 청록색 틴 로봇](https://unsplash.com/photos/ecwv2mk-cqA) | Nick Fewings · Unsplash |
| `robot-5.jpg` | 신작 카드 5 | [나무 테이블 위 틴 로봇 두 대](https://unsplash.com/photos/kqv37CRVnVc) | Theo · Unsplash |
| `robot-6.jpg` | 신작 카드 6 | [파란 배경의 빈티지 로봇](https://burst.shopify.com/photos/vintage-robot-full-body-blue-background) | Matthew Henry · Burst |

- 아이콘: [Font Awesome Free](https://fontawesome.com) (CC BY 4.0)
