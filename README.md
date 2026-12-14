# 업종별 랜딩페이지 템플릿 9종 + 전용 어드민 9종

빌드 도구 없이 바로 쓰는 반응형 랜딩페이지 템플릿 모음입니다.
모든 CTA 버튼이 **레이어 팝업 상담·예약 폼**을 열고, 접수된 상담은 업종별 **전용 어드민 대시보드**에서 바로 관리됩니다.
파일 하나에 HTML · CSS · JavaScript가 모두 들어 있어, 열어서 고치고 그대로 배포할 수 있습니다.

**라이브 데모:** https://m-kyu.github.io/landing-templates-kit/  
**어드민 데모:** https://m-kyu.github.io/landing-templates-kit/admin/01-clinic-beauty-admin.html (ID `admin` / PW `1234`)  
**다운로드:** 저장소 전체(HTML 9개 + 어드민 9개 + `assets/` 사진 19컷)를 받아 폴더째 열면 됩니다


```
landing-templates/
├─ index.html                        ← 템플릿 목록·미리보기 (이 파일부터 열어 보세요)
├─ 01-clinic-beauty.html             ← 병원·피부과·뷰티 (루체 피부클리닉)
├─ 02-b2b-saas.html                  ← B2B·스타트업·IT (플로우덱스)
├─ 03-academy-coaching.html          ← 학원·강의·1:1 코칭 (스택업 아카데미)
├─ 04-interior-local.html            ← 인테리어·시공·로컬 매장 (아틀리에 모노)
├─ 05-law-tax.html                   ← 법률·세무·노무 (법무·세무 파트너스 정론)
├─ 06-fitness-pilates.html           ← 필라테스·PT·요가 (모브 스튜디오)
├─ 07-stay-pension.html              ← 펜션·풀빌라·독채숙소 (스테이 윤슬)
├─ 08-fnb-franchise.html             ← 식당·카페·프랜차이즈 창업 (온기 로스터스 & 키친)
├─ 09-wedding-studio.html            ← 웨딩·스튜디오·스냅 (아르떼 스튜디오)
├─ admin/                            ← 업종별 전용 어드민 9종
│  ├─ 01-clinic-beauty-admin.html
│  ├─ 02-b2b-saas-admin.html
│  ├─ 03-academy-coaching-admin.html
│  ├─ 04-interior-local-admin.html
│  ├─ 05-law-tax-admin.html
│  ├─ 06-fitness-pilates-admin.html
│  ├─ 07-stay-pension-admin.html
│  ├─ 08-fnb-franchise-admin.html
│  └─ 09-wedding-studio-admin.html
├─ assets/                           ← 템플릿에 들어간 사진 19컷 (JPG, 가로 1200px)
├─ previews/                         ← 템플릿별 전체 페이지 미리보기 9장 (판매·상담용 JPG)
└─ README.md
```

---

## 1. 바로 열어보기

`index.html`을 더블클릭하면 9개 템플릿 목록이 나옵니다.

- 카드의 **템플릿 보기** → 해당 랜딩페이지
- 카드의 **어드민 보기** → 그 업종 전용 어드민 대시보드 (`admin/…-admin.html`)
- 상단 분류 칩(상담·예약 / 제품·도입 / 모집·신청 / 포트폴리오)으로 원하는 유형만 골라 볼 수 있습니다.

**어드민 테스트 계정: `admin` / `1234`**
(어드민 페이지를 열면 로그인 화면이 먼저 나옵니다. 로그인 상태는 `sessionStorage`에 저장되어 탭을 닫으면 풀립니다.)

로컬에서 열어도 폰트·기능이 모두 동작합니다. 인터넷이 없으면 시스템 폰트로 대체됩니다.

---

## 2. 전용 어드민 9종

각 템플릿마다 그 업종에 맞춘 어드민 페이지가 하나씩 있습니다. 같은 화면을 색만 바꾼 것이 아니라, **업종별 접수 항목·컬럼·배지·샘플 접수가 모두 다릅니다.**

| 어드민 파일 | 대상 템플릿 | 목록에 표시되는 업종 컬럼 |
|---|---|---|
| `admin/01-clinic-beauty-admin.html` | 루체 피부클리닉 | 관심 시술 · 희망 상담 시간 |
| `admin/02-b2b-saas-admin.html` | 플로우덱스 | 회사명 · 회사 규모 · 업무 이메일 |
| `admin/03-academy-coaching-admin.html` | 스택업 아카데미 | 희망 과정 · 현재 수준 |
| `admin/04-interior-local-admin.html` | 아틀리에 모노 | 공간 유형 · 평수 · 예산대 |
| `admin/05-law-tax-admin.html` | 정론 | 상담 분야 · 상담 방식 |
| `admin/06-fitness-pilates-admin.html` | 모브 스튜디오 | 희망 클래스 · 희망 요일 |
| `admin/07-stay-pension-admin.html` | 스테이 윤슬 | 체크인·체크아웃 · 객실 · 인원 |
| `admin/08-fnb-franchise-admin.html` | 온기 로스터스 & 키친 | 창업 지역 · 매장 형태 · 평수 |
| `admin/09-wedding-studio-admin.html` | 아르떼 스튜디오 | 예식일 · 패키지 · 하객 규모 |

### 어드민 기능

- **로그인 게이트** — 아이디 `admin` / 비밀번호 `1234`. 틀리면 오류 메시지, 맞으면 대시보드. Enter 로그인, 우측 상단·사이드바 로그아웃.
- **KPI 카드** — 전체 접수 / 신규접수 / 연락완료 / 예약확정 + 오늘 접수 건수.
- **상태 필터 탭** — 전체 · 신규접수 · 연락완료 · 예약확정 · 보류 (건수 표시).
- **검색** — 이름 · 연락처 · 이메일 · 회사 · 지역 · 메모 · 접수번호 통합 검색.
- **상태 변경** — 목록의 상태 배지를 눌러 바로 변경 (`신규접수` / `연락완료` / `예약확정` / `보류`). 즉시 저장됩니다.
- **메모** — 메모 셀 또는 `상세` 버튼 → 상세 창에서 메모 작성 후 `저장`.
- **상세 보기** — 접수번호·접수시각·상태·업종별 전체 항목·팝업에서 선택한 값(칩)을 한 번에 확인.
- **테스트 접수 도착** — 실제 손님 없이 알림·목록 갱신을 시험하는 시뮬레이션 버튼.
- **새 접수 알림** — `알림 켜기`를 누르면 ① 토스트 ② 웹 오디오 알림음 ③ (브라우저 허용 시) 데스크톱 알림이 함께 동작합니다.
- **연동 설정** — Google Apps Script 웹앱 URL을 넣으면 팝업 접수가 구글 시트·텔레그램으로도 전송됩니다.
- **CSV 내보내기** — 현재 목록 전체를 엑셀에서 바로 여는 CSV로 저장.
- **샘플 접수 4~5건** — 업종에 맞는 현실적인 예시가 미리 들어 있어, 열자마자 화면을 확인할 수 있습니다.

### 데이터가 쌓이는 방식

랜딩페이지와 어드민은 같은 브라우저 저장소(`localStorage`)를 공유합니다.

| 템플릿 | 저장 키 |
|---|---|
| 01 루체 피부클리닉 | `pickle_leads_01` |
| 02 플로우덱스 | `pickle_leads_02` |
| 03 스택업 아카데미 | `pickle_leads_03` |
| 04 아틀리에 모노 | `pickle_leads_04` |
| 05 정론 | `pickle_leads_05` |
| 06 모브 스튜디오 | `pickle_leads_06` |
| 07 스테이 윤슬 | `pickle_leads_07` |
| 08 온기 로스터스 & 키친 | `pickle_leads_08` |
| 09 아르떼 스튜디오 | `pickle_leads_09` |

예를 들어 `01-clinic-beauty.html`의 팝업에서 상담을 넣으면 → `pickle_leads_01`에 저장되고 → `admin/01-clinic-beauty-admin.html`을 열면 목록 맨 위에 그 접수가 보입니다. (어드민이 열려 있으면 5초 간격으로 자동으로 새 접수를 확인하고 알림을 띄웁니다.)

> 데모 편의를 위한 **브라우저 저장 방식**입니다. 방문자마다 브라우저가 다르므로, 실제 영업에 쓰려면 아래 3장의 구글 시트 연동을 함께 설정하세요.

---

## 3. 레이어 팝업 상담·예약 폼

모든 템플릿의 상담/예약 폼이 **레이어 팝업(모달)** 으로 바뀌었습니다.
페이지 맨 아래의 정적 폼 섹션은 **CTA 배너**로 정리했고, 헤더·히어로·카드·계산기·하단 CTA 등 **페이지의 모든 상담 버튼이 이 팝업을 엽니다.**

### 팝업 동작

- `ESC` · 배경(backdrop) 클릭 · 우측 상단 `X` 로 닫기
- 열릴 때 첫 입력칸으로 포커스 이동, 닫히면 원래 버튼으로 포커스 복귀 (Tab 포커스 트랩)
- 팝업이 열린 동안 배경 스크롤 잠금
- 이름·연락처·이메일·필수 선택값 검증 (오류 시 해당 칸에 메시지)
- 연락처 자동 하이픈 (`01012345678` → `010-1234-5678`)
- 개인정보 수집·이용 동의 체크 (필수), `내용 보기` → 개인정보 처리방침 모달
- 제출 → **접수번호(`REQ-YYYYMMDD-XXXX`)** 발급 + 완료 화면 + 토스트
- 데스크톱·모바일 모두 동일하게 동작 (모바일에서는 화면 높이에 맞춰 내부 스크롤)

### 페이지에서 고른 값이 팝업으로 전달됩니다

계산기·카드·필터에서 고른 값이 팝업 상단 **`선택하신 내용`** 칩과 폼 항목으로 함께 넘어갑니다.

| 템플릿 | 전달되는 값 |
|---|---|
| 01 클리닉 | 시술 카드 → `관심 시술` 선택 |
| 02 SaaS | 요금제 카드(Starter/Pro/Enterprise) → 회사 규모 + `요금제` 칩 |
| 03 아카데미 | 과정 카드 → `관심 과정` 선택, 시간표 → 요일 칩 |
| 04 인테리어 | CTA 배너 계산기(공간·평수) → 폼 항목 + **예상 공사비 범위** 칩 |
| 05 법률 | 업무분야 카드 → `상담 분야` 선택 |
| 06 필라테스 | 프로그램 카드 → `관심 프로그램`, 요일 탭 → 요일 칩 |
| 07 펜션 | 객실 카드 → `객실`, 예약 바(체크인·체크아웃·인원) → 폼 항목 + 예상 금액 칩 |
| 08 F&B | 창업비 계산기(평수·형태·지역) → 매장 형태·평수 + **예상 창업비** 칩 |
| 09 웨딩 | 패키지 선택 → `패키지` + 예식일·패키지 칩 |

계산기·필터·시간표는 기존처럼 페이지에 그대로 남아 있습니다.

### 구조 (수정할 때 보는 곳)

```html
<!-- 1) 페이지 어딘가의 CTA -->
<button class="btn btn--primary" type="button" data-lead-open>상담 예약 신청하기</button>
<!-- 또는 기존 앵커 그대로: <a href="#reserve">…</a> 도 팝업을 엽니다 -->

<!-- 2) 레이어 팝업 (</body> 근처) -->
<div class="modal lead-modal" id="leadModal" role="dialog" aria-modal="true" aria-hidden="true">
  <div class="modal__backdrop" data-lead-close></div>
  <div class="modal__panel lead-modal__panel">
    <button class="modal__close" data-lead-close>…</button>
    <div class="lead-modal__head">…</div>
    <div class="lead-ctx" id="leadCtx" hidden></div>
    <div class="lead-form-wrap" id="formCard">
      <!-- 기존 <form> 이 그대로 들어 있습니다 (필드 추가·삭제 가능) -->
    </div>
  </div>
</div>

<!-- 3) 설정 -->
<script>
window.PICKLE_LEAD = {
  key: 'pickle_leads_01',      // 저장 키
  section: '#reserve',         // 이 앵커를 가진 링크도 팝업을 엶
  formId: 'reserveForm',
  brand: '루체 피부클리닉',
  template: '01-clinic-beauty.html',
  required: ['name', 'phone'],
  ctxField: 'treatment',       // 카드 제목을 이 select 값으로 자동 선택
  collect: function () { return {}; }  // 계산기 값 등 추가 전달
};
</script>
```

- 폼 항목을 늘리거나 줄여도 `<form>` 안의 `.field` 구조만 지키면 어드민 상세 화면에 그대로 표시됩니다.
- 새 CTA 버튼을 추가하려면 `data-lead-open` 속성만 붙이면 됩니다.
- 팝업을 코드로 열려면 `window.PickleLeadPopup.open()` / 닫으려면 `window.PickleLeadPopup.close()`.

---

## 4. 폼을 실제로 접수되게 만들기

기본 상태에서도 접수는 **브라우저(localStorage)에 저장**되고 어드민에 바로 나타납니다.
여러 사람이 각자 다른 기기에서 접수하는 실제 운영에서는 아래 방법으로 서버에 모아 주세요.

**방법 A — Google Apps Script (구글 시트 + 텔레그램)**
1. 구글 시트를 만들고 GitHub 저장소의 `admin-kit/Code.gs`를 붙여 넣습니다.
2. `배포 → 웹앱`으로 배포하고 `/exec` 주소를 복사합니다.
3. 어드민의 **연동 설정**에 그 주소를 저장합니다. (같은 브라우저의 팝업이 자동으로 함께 전송합니다)
4. 코드에서 텔레그램 봇 토큰·채팅 ID를 채우면 새 접수가 텔레그램으로도 옵니다.

**방법 B — 자체 API**

각 템플릿의 팝업 엔진에서 전송 부분만 바꾸면 됩니다. (검색: `sendToEndpoint`)

```js
fetch('/api/reservation', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload)
}).then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
  .then(function () { /* 성공 처리 */ })
  .catch(function () { toast('전송에 실패했습니다. 잠시 후 다시 시도해 주세요.'); });
```

**방법 C — 전화·카카오톡만 받기**
팝업의 `<form>` 블록을 지우고 완료 화면 자리에 전화 버튼을 두면 됩니다.
`<a class="btn" href="tel:0212345678">전화 상담</a>`

---

## 5. 브랜드에 맞게 바꾸기

### 색상 · 폰트

각 파일 상단 `<style>` 첫 부분의 `:root` 변수를 수정합니다.

```css
:root{
  --ink:#221F1B;        /* 기본 글자색 */
  --champagne:#C0A16B;  /* 포인트 색 (템플릿마다 변수 이름이 다릅니다) */
  --ivory:#FAF6EF;      /* 배경색 */
  --font-body:'Pretendard Variable', ...;
}
```

변수만 바꿔도 버튼·카드·링크·팝업 색이 함께 바뀝니다.
템플릿별 포인트 변수 이름은 05 `--forest`/`--brass`, 06 `--sage`/`--olive`, 07 `--slate`/`--wood`, 08 `--espresso`/`--terra`, 09 `--blush`/`--champagne`입니다.

어드민의 색은 각 어드민 파일 `:root`의 `--accent` / `--accent-dp` / `--accent-soft` / `--bg` 값입니다.

### 회사명 · 연락처

- 상호: `<a class="logo">` 안의 텍스트, `<title>`, `<meta name="description">`
- 전화: `tel:0212345678` 링크와 표시되는 번호를 함께 바꿔 주세요. (검색·치환 권장)
- 주소·사업자번호: `<footer>` 안의 정보

### 이미지 교체하기

히어로·섹션·포트폴리오 사진은 `assets/` 폴더의 JPG를 그대로 씁니다.
**같은 파일 이름으로 덮어쓰면 HTML은 고치지 않아도 됩니다** (가로 1200px 권장).

| 파일 | 쓰이는 곳 |
|---|---|
| `clinic-hero.jpg` | 01 클리닉 히어로 (아치 프레임) |
| `saas-workspace.jpg` | 02 SaaS 워크스페이스 섹션 |
| `academy-hero.jpg` | 03 아카데미 스튜디오(강의실) 섹션 |
| `interior-hero.jpg` | 04 인테리어 히어로 대표 프로젝트 |
| `interior-living.jpg` | 04 포트폴리오 — 송도 하우스 (주거) |
| `interior-commercial.jpg` | 04 포트폴리오 — 성수 카페 모노 (상업) |
| `interior-kitchen.jpg` | 04 포트폴리오 — 마포 아파트 주방 (부분시공) |
| `interior-bedroom.jpg` | 04 포트폴리오 — 판교 신혼집 (주거) |
| `interior-office.jpg` | 04 포트폴리오 — 광화문 오피스 라운지 (상업) |
| `interior-bathroom.jpg` | 04 포트폴리오 — 연남동 화장실 (부분시공) |
| `law-hero.jpg` | 05 법률 히어로 (상담실) |
| `fitness-hero.jpg` | 06 필라테스 히어로 + 공간 섹션 |
| `stay-hero.jpg` | 07 숙소 히어로 + 풀빌라 객실 |
| `stay-room.jpg` | 07 소개 섹션 + 윤슬하우스 객실 |
| `stay-spa.jpg` | 07 스파 스위트 객실 + 스파 섹션 |
| `fnb-hero.jpg` | 08 F&B 히어로 + 브랜드 스토리 |
| `wedding-hero.jpg` | 09 웨딩 히어로 + 갤러리 |
| `wedding-bouquet.jpg` | 09 갤러리 (부케) |
| `wedding-veil.jpg` | 09 갤러리 (베일) |

마크업은 `<img>` + `object-fit:cover` 구조라, 비율이 다른 사진을 넣어도 프레임에 맞춰 잘립니다.
`assets/`의 사진은 AI로 생성한 이미지라 별도 라이선스 없이 상업적으로 사용할 수 있습니다(인물·상표 없음).

---

## 6. 배포

- **정적 호스팅**: Netlify(폴더 드래그), Vercel, GitHub Pages, Cloudflare Pages
- **일반 웹호스팅**: FTP로 폴더째 업로드 (`admin/` 폴더도 함께)
- **고객 시안 제출**: `assets/`·`admin/` 폴더를 함께 보내면 사진과 어드민까지 그대로 열립니다.

배포 전 체크리스트
- [ ] `<title>` / `description` 문구 변경
- [ ] 전화번호·주소·사업자 정보 실제 값으로 변경
- [ ] 어드민 비밀번호(`1234`)를 실제 운영 값으로 변경 — 각 어드민 파일의 로그인 검증 부분(검색: `'1234'`)
- [ ] 폼 전송 연결 (또는 폼 제거)
- [ ] 개인정보 수집·이용 문구를 실제 정책에 맞게 수정
- [ ] 파비콘 추가 (`<link rel="icon" ...>`)
- [ ] 사진 교체 후 최적화 (가로 1200px·1장당 300KB 이하 권장)

> 어드민 페이지의 `1234`는 **데모용**입니다. 실제로 쓰실 때는 반드시 바꿔 주세요.
> 브라우저 저장(localStorage)만으로는 방문자별로 데이터가 분리되므로, 실제 접수는 4장의 서버 연동을 권장합니다.

---

## 7. 템플릿별 구성

| 파일 | 업종 | 핵심 섹션 | 주요 인터랙션 |
|---|---|---|---|
| `01-clinic-beauty.html` | 병원·피부과·뷰티 | 시술 카드 · 전후 비교 · 의료진 · FAQ · 상담 CTA | 비교 슬라이더, 아코디언, 레이어 팝업 예약 폼, 시술 카드→팝업 연동 |
| `02-b2b-saas.html` | B2B·스타트업·IT | 대시보드 목업 · 기능 · 도입 효과 · 요금제 · 후기 · 데모 CTA | 월/연 요금 토글, 제품 소개 모달, 레이어 팝업 데모 신청, 요금제→회사 규모 연동 |
| `03-academy-coaching.html` | 학원·강의·코칭 | 모집 카운트다운 · 과정 3종 · 주차별 커리큘럼 · 결과물 · 강사 | 다음 기수 자동 계산, 잔여석 게이지, 커리큘럼 아코디언, 과정 카드→팝업 연동 |
| `04-interior-local.html` | 인테리어·시공·로컬 | 대표 프로젝트 · 포트폴리오 필터 · 서비스 · 4단계 견적 프로세스 | 분류 필터, CTA 배너 평수·공간별 예상 공사비 계산기 → 팝업 전달 |
| `05-law-tax.html` | 법률·세무·노무 | 업무분야 4종 · 대표사례 · 구성원 · 진행 절차 · FAQ | 상담 방식 선택, 아코디언, 업무분야 카드→상담 분야 연동 |
| `06-fitness-pilates.html` | 필라테스·PT·요가 | 히어로 · 프로그램 6종 · 요일별 시간표 · 공간 · 강사 · 후기 | 프로그램 필터 탭, 요일별 시간표, 프로그램 카드→팝업 연동 |
| `07-stay-pension.html` | 펜션·풀빌라·독채 | 히어로 · 예약 바 · 객실 4종 · 스파 · 주변 여행 · FAQ | 객실 필터, 체크인/아웃 → 박 수·예상 요금, 객실 카드·예약 바→팝업 연동 |
| `08-fnb-franchise.html` | 식당·카페·프랜차이즈 | 브랜드 스토리 · 시그니처 메뉴 · 창업 지원 · 창업비 계산기 · 가맹 절차 | 메뉴 필터, 평수·형태·지역별 창업비 계산기 → 팝업 전달 |
| `09-wedding-studio.html` | 웨딩·스튜디오·스냅 | 히어로 · 소개 · 패키지 3종 · 갤러리 · 진행 과정 · 후기 · FAQ | 패키지 선택 → 요약 바·견적 동기화, 패키지→팝업 연동 |

---

## 8. 참고 사항

- `previews/` 폴더의 JPG는 각 템플릿 전체 화면을 캡처한 이미지입니다. 크몽·숨고·인스타그램 등에 판매용 샘플로 바로 올릴 수 있습니다(가로 1200px).
- 모든 템플릿의 인물·회사·수치·후기·금액은 **예시**입니다. 실제 사용 시 반드시 교체하세요.
- 병원 템플릿은 의료광고 관련 법령(사전심의 등)을, 학원은 학원법상 광고 기준을, 법률·세무는 변호사법·세무사법 광고 기준을, 프랜차이즈는 가맹사업법(정보공개서)을 확인한 뒤 사용하세요.
- 접수 데이터는 기본적으로 방문자 브라우저에 저장되며, 서버로 보내지 않는 한 외부에 전송되지 않습니다.
- 폰트: [Pretendard](https://github.com/orioncactus/pretendard) (SIL OFL), [Noto Serif KR](https://fonts.google.com/noto/specimen/Noto+Serif+KR), [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond), [Fraunces](https://fonts.google.com/specimen/Fraunces), [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) — 모두 무료 상업 이용 가능.
- 아이콘은 모두 인라인 SVG로 직접 그려 별도 라이선스가 없습니다.

---

문의: 템플릿을 판매·수정할 때 이 README를 함께 전달하면 구매자가 바로 사용할 수 있습니다.
