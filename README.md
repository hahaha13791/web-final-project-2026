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
