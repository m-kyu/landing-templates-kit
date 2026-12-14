# 업종별 랜딩페이지 템플릿 4종

빌드 도구 없이 바로 쓰는 반응형 랜딩페이지 템플릿 모음입니다.
파일 하나에 HTML · CSS · JavaScript가 모두 들어 있어, 열어서 고치고 그대로 배포할 수 있습니다.

```
landing-templates/
├─ index.html                  ← 템플릿 목록·미리보기 (이 파일부터 열어 보세요)
├─ 01-clinic-beauty.html       ← 병원·피부과·뷰티 (루체 피부클리닉)
├─ 02-b2b-saas.html            ← B2B·스타트업·IT (플로우덱스)
├─ 03-academy-coaching.html    ← 학원·강의·1:1 코칭 (스택업 아카데미)
├─ 04-interior-local.html      ← 인테리어·시공·로컬 매장 (아틀리에 모노)
├─ previews/                  ← 템플릿별 전체 페이지 미리보기 이미지 (판매·상담용 JPG)
└─ README.md
```

## 1. 바로 열어보기

`index.html`을 더블클릭하면 4개 템플릿 목록이 나옵니다. 각 카드를 누르면 해당 템플릿으로 이동합니다.
(로컬에서 열어도 폰트·기능이 모두 동작합니다. 인터넷이 없으면 시스템 폰트로 대체됩니다.)

## 2. 브랜드에 맞게 바꾸기

### 색상 · 폰트
각 파일 상단 `<style>` 첫 부분의 `:root` 변수를 수정합니다.

```css
:root{
  --ink:#221F1B;        /* 기본 글자색 */
  --champagne:#C0A16B;  /* 포인트 색 */
  --ivory:#FAF6EF;      /* 배경색 */
  --font-body:'Pretendard Variable', ...;
}
```

변수만 바꿔도 버튼·카드·링크 색이 함께 바뀝니다.

### 회사명 · 연락처
- 상호: `<a class="logo">` 안의 텍스트, `<title>`, `<meta name="description">`
- 전화: `tel:0212345678` 링크와 표시되는 번호를 함께 바꿔 주세요. (검색·치환 권장)
- 주소·사업자번호: `<footer>` 안의 정보

### 이미지 넣기
사진 자리는 CSS 그라디언트와 SVG로 만든 플레이스홀더입니다.
실제 사진을 넣을 때는 해당 요소의 배경을 교체하면 됩니다.

```css
/* 예: 클리닉 전후 사진 */
.ba__before{ background:url("images/before.jpg") center/cover; }
.ba__after { background:url("images/after.jpg")  center/cover; }
```

```html
<!-- 예: 인테리어 대표 프로젝트 -->
<div class="feature__frame" style="background:url('images/songdo.jpg') center/cover">
```

히어로 이미지는 `<div class="arch">`(01), `.mock`(02), `.cohort`(03), `.feature__frame`(04) 안의
SVG를 지우고 배경 이미지를 넣으면 가장 깔끔합니다.

## 3. 폼을 실제로 접수되게 만들기

폼은 지금 "성공 화면 + 토스트"까지만 동작하는 데모입니다.
각 파일의 `<script>` 안에 아래 주석 위치가 있습니다.

```js
/* ↓ 실제 운영 시 이 부분을 백엔드 전송으로 교체하세요. */
```

**방법 A — 자체 API**
```js
fetch('/api/reservation', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(Object.fromEntries(new FormData(form)))
})
  .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
  .then(function () {
    formCard.classList.add('is-done');
    toast('상담 신청이 접수되었습니다.');
  })
  .catch(function () { toast('전송에 실패했습니다. 잠시 후 다시 시도해 주세요.'); });
```

**방법 B — 구글 시트 / Formspree / 네이버 폼**
- Google Apps Script 웹앱 URL, Formspree 엔드포인트 등을 `fetch` 주소로 넣으면 됩니다.
- `name` 속성값(예: `name`, `phone`, `email`, `message`)이 그대로 전송됩니다.

**방법 C — 카카오톡·전화만 받기**
폼 대신 버튼만 남기려면 `<form>` 블록을 지우고
`<a class="btn" href="tel:0212345678">전화 상담</a>` 형태로 바꾸면 됩니다.

## 4. 배포

- **정적 호스팅**: Netlify(폴더 드래그), Vercel, GitHub Pages, Cloudflare Pages
- **일반 웹호스팅**: FTP로 폴더째 업로드
- **고객 시안 제출**: 파일을 그대로 보내도 열립니다(외부 이미지 없음, 웹폰트만 CDN).

배포 전 체크리스트
- [ ] `<title>` / `description` 문구 변경
- [ ] 전화번호·주소·사업자 정보 실제 값으로 변경
- [ ] 폼 전송 연결 (또는 폼 제거)
- [ ] 개인정보 수집·이용 문구를 실제 정책에 맞게 수정
- [ ] 파비콘 추가 (`<link rel="icon" ...>`)
- [ ] 이미지 최적화(WebP, 1장당 300KB 이하 권장)

## 5. 템플릿별 구성

| 파일 | 업종 | 핵심 섹션 | 주요 인터랙션 |
|---|---|---|---|
| `01-clinic-beauty.html` | 병원·피부과·뷰티 | 시술 카드 · 전후 비교 · 의료진 · FAQ · 예약 폼 | 비교 슬라이더, 아코디언, 예약 폼 검증, 개인정보 모달 |
| `02-b2b-saas.html` | B2B·스타트업·IT | 대시보드 목업 · 기능 · 도입 효과 · 요금제 · 후기 · 데모 신청 | 월/연 요금 토글, 제품 소개 모달, 데모 폼 |
| `03-academy-coaching.html` | 학원·강의·코칭 | 모집 카운트다운 · 과정 3종 · 주차별 커리큘럼 · 결과물 · 강사 · 상담 폼 | 다음 기수 자동 계산 카운트다운, 잔여석 게이지, 커리큘럼 아코디언 |
| `04-interior-local.html` | 인테리어·시공·로컬 | 대표 프로젝트 · 포트폴리오 필터 · 서비스 · 4단계 견적 프로세스 · 견적 폼 | 분류 필터, 평수·공간별 예상 공사비 계산기 |

## 6. 참고 사항

- `previews/` 폴더의 JPG는 각 템플릿 전체 화면을 캡처한 이미지입니다. 크몽·숨고·인스타그램 등에
  판매용 샘플 이미지로 바로 올릴 수 있습니다(가로 1200px).

- 모든 템플릿의 인물·회사·수치·후기는 **예시**입니다. 실제 사용 시 반드시 교체하세요.
- 병원 템플릿은 의료광고 관련 법령(사전심의 등)을, 학원 템플릿은 학원법상 광고 기준을 확인한 뒤 사용하세요.
- 폰트: [Pretendard](https://github.com/orioncactus/pretendard) (SIL OFL), [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) (OFL) — 무료 상업 이용 가능.
- 아이콘은 모두 인라인 SVG로 직접 그려 별도 라이선스가 없습니다.

---
문의: 템플릿을 판매·수정할 때 이 README를 함께 전달하면 구매자가 바로 사용할 수 있습니다.

## 5. 어드민 키트 (admin-kit/)

`admin-kit/` 폴더에는 랜딩페이지 상담 접수를 구글 시트에 모으고 텔레그램 · PC 알림으로 받아보는 관리자 화면이 들어 있습니다.

```
admin-kit/
├─ admin.html                 ← 어드민 대시보드 (파일 더블클릭 시 데모 모드로 바로 동작)
├─ landing-form-example.html  ← 상담 접수 폼 예시 (구글 앱스 스크립트 연동)
├─ Code.gs                    ← 구글 앱스 스크립트 백엔드 코드
└─ SETUP-GUIDE.md             ← 15분 설치 가이드 (구글 시트 → 텔레그램 봇 → 웹 앱 배포)
```

바로 열어보기: `admin-kit/admin.html` (데모 모드) · 설치 안내: `admin-kit/SETUP-GUIDE.md`
