# 업종별 랜딩페이지 템플릿 9종

빌드 도구 없이 바로 쓰는 반응형 랜딩페이지 템플릿 모음입니다.
파일 하나에 HTML · CSS · JavaScript가 모두 들어 있어, 열어서 고치고 그대로 배포할 수 있습니다.

**라이브 데모:** https://m-kyu.github.io/landing-templates-kit/  
**다운로드:** 저장소 전체(HTML 9개 + `assets/` 사진 19컷)를 받아 폴더째 열면 됩니다

```
landing-templates/
├─ index.html                  ← 템플릿 목록·미리보기 (이 파일부터 열어 보세요)
├─ 01-clinic-beauty.html       ← 병원·피부과·뷰티 (루체 피부클리닉)
├─ 02-b2b-saas.html            ← B2B·스타트업·IT (플로우덱스)
├─ 03-academy-coaching.html    ← 학원·강의·1:1 코칭 (스택업 아카데미)
├─ 04-interior-local.html      ← 인테리어·시공·로컬 매장 (아틀리에 모노)
├─ 05-law-tax.html             ← 법률·세무·노무 (법무·세무 파트너스 정론)
├─ 06-fitness-pilates.html     ← 필라테스·PT·요가 (모브 스튜디오)
├─ 07-stay-pension.html        ← 펜션·풀빌라·독채숙소 (스테이 윤슬)
├─ 08-fnb-franchise.html       ← 식당·카페·프랜차이즈 창업 (온기 로스터스 & 키친)
├─ 09-wedding-studio.html      ← 웨딩·스튜디오·스냅 (아르떼 스튜디오)
├─ assets/                     ← 템플릿에 들어간 사진 19컷 (JPG, 가로 1200px)
├─ previews/                   ← 템플릿별 전체 페이지 미리보기 9장 (판매·상담용 JPG)
└─ README.md
```

## 1. 바로 열어보기

`index.html`을 더블클릭하면 9개 템플릿 목록이 나옵니다. 상단의 분류 칩(상담·예약 / 제품·도입 / 모집·신청 / 포트폴리오)으로 원하는 유형만 골라 볼 수 있고, 각 카드를 누르면 해당 템플릿으로 이동합니다.
(로컬에서 열어도 폰트·기능이 모두 동작합니다. 인터넷이 없으면 시스템 폰트로 대체됩니다.)

## 2. 브랜드에 맞게 바꾸기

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

변수만 바꿔도 버튼·카드·링크 색이 함께 바뀝니다.
템플릿별 포인트 변수 이름은 05 `--forest`/`--brass`, 06 `--sage`/`--olive`, 07 `--slate`/`--wood`, 08 `--espresso`/`--terra`, 09 `--blush`/`--champagne`입니다.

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

```html
<!-- 예: 07 숙소 히어로 -->
<img src="assets/stay-hero.jpg" alt="..." width="1200" height="800" loading="eager">
```

```html
<!-- 예: 09 갤러리 타일 -->
<img src="assets/wedding-bouquet.jpg" alt="..." width="1200" height="1500" loading="lazy">
```

01 클리닉은 아치 프레임 안쪽 `.arch__img`, 02는 `.workspace__shot img`, 03은 `.studio__shot img`, 05는 `.frame__img`, 06은 `.studio__art img`, 07은 `.intro__art img`, 08은 `.story__art img`, 09는 `.gtile img`입니다.
사진을 빼고 원래의 CSS 그라디언트 자리로 돌리려면 해당 `<img>`만 지우면 됩니다.

`assets/`의 사진은 AI로 생성한 이미지라 별도 라이선스 없이 상업적으로 사용할 수 있습니다(인물·상표 없음).
실제 시공 사진·매장 사진으로 바꾸는 편이 전환에는 더 유리합니다.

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
- **고객 시안 제출**: `assets/` 폴더를 함께 보내면 사진까지 그대로 열립니다(외부 이미지 서버 불필요, 웹폰트만 CDN).

배포 전 체크리스트
- [ ] `<title>` / `description` 문구 변경
- [ ] 전화번호·주소·사업자 정보 실제 값으로 변경
- [ ] 폼 전송 연결 (또는 폼 제거)
- [ ] 개인정보 수집·이용 문구를 실제 정책에 맞게 수정
- [ ] 파비콘 추가 (`<link rel="icon" ...>`)
- [ ] 사진 교체 후 최적화(가로 1200px·1장당 300KB 이하 권장. 현재 `assets/`는 19장 합계 약 3MB)

## 5. 템플릿별 구성

| 파일 | 업종 | 핵심 섹션 | 주요 인터랙션 |
|---|---|---|---|
| `01-clinic-beauty.html` | 병원·피부과·뷰티 | 시술 카드 · 전후 비교 · 의료진 · FAQ · 예약 폼 | 비교 슬라이더, 아코디언, 예약 폼 검증, 개인정보 모달 |
| `02-b2b-saas.html` | B2B·스타트업·IT | 대시보드 목업 · 기능 · 도입 효과 · 요금제 · 후기 · 데모 신청 | 월/연 요금 토글, 제품 소개 모달, 데모 폼 |
| `03-academy-coaching.html` | 학원·강의·코칭 | 모집 카운트다운 · 과정 3종 · 주차별 커리큘럼 · 결과물 · 강사 · 상담 폼 | 다음 기수 자동 계산 카운트다운, 잔여석 게이지, 커리큘럼 아코디언 |
| `04-interior-local.html` | 인테리어·시공·로컬 | 대표 프로젝트 · 포트폴리오 필터 · 서비스 · 4단계 견적 프로세스 · 견적 폼 | 분류 필터, 평수·공간별 예상 공사비 계산기 |
| `05-law-tax.html` | 법률·세무·노무 | 업무분야 4종 · 대표사례 · 구성원 · 진행 절차 · FAQ · 비밀 상담 폼 | 상담 방식 선택, 대표사례 카드, 아코디언, 비밀 상담 폼 검증 |
| `06-fitness-pilates.html` | 필라테스·PT·요가 | 히어로 · 프로그램 6종 · 요일별 시간표 · 공간 · 강사 · 후기 · 1일 체험 | 프로그램 필터 탭, 요일별 시간표 전환, 체험 예약 폼 |
| `07-stay-pension.html` | 펜션·풀빌라·독채 | 히어로 · 예약 바 · 객실 4종 · 스파 · 주변 여행 · 이용 안내 · FAQ | 객실 필터, 체크인/아웃 → 박 수·예상 요금 계산, 예약 바→폼 자동 입력 |
| `08-fnb-franchise.html` | 식당·카페·프랜차이즈 | 브랜드 스토리 · 시그니처 메뉴 · 창업 지원 · 창업비 계산기 · 가맹 절차 · 매장 | 메뉴 필터, 평수·형태·지역별 창업비 계산기, 계산 결과→상담 폼 연동 |
| `09-wedding-studio.html` | 웨딩·스튜디오·스냅 | 히어로 · 소개 · 패키지 3종 · 갤러리 · 진행 과정 · 후기 · FAQ · 견적 폼 | 패키지 선택 → 요약 바·견적 폼 금액 동기화, 예식일 요약 |

## 6. 참고 사항

- `previews/` 폴더의 JPG는 각 템플릿 전체 화면을 캡처한 이미지입니다. 크몽·숨고·인스타그램 등에
  판매용 샘플 이미지로 바로 올릴 수 있습니다(가로 1200px).
- 모든 템플릿의 인물·회사·수치·후기·금액은 **예시**입니다. 실제 사용 시 반드시 교체하세요.
- 병원 템플릿은 의료광고 관련 법령(사전심의 등)을, 학원은 학원법상 광고 기준을,
  법률·세무는 변호사법·세무사법 광고 기준을, 프랜차이즈는 가맹사업법(정보공개서)을 확인한 뒤 사용하세요.
- 폰트: [Pretendard](https://github.com/orioncactus/pretendard) (SIL OFL), [Noto Serif KR](https://fonts.google.com/noto/specimen/Noto+Serif+KR), [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond), [Fraunces](https://fonts.google.com/specimen/Fraunces), [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) — 모두 무료 상업 이용 가능.
- 아이콘은 모두 인라인 SVG로 직접 그려 별도 라이선스가 없습니다.
- `assets/` 사진은 AI 생성 이미지입니다(인물·상표 없음). 자유롭게 쓰거나 실제 촬영본으로 교체하세요.

## 7. 어드민 키트 (admin-kit/)

`admin-kit/` 폴더에는 랜딩페이지 상담 접수를 구글 시트에 모으고 텔레그램 · PC 알림으로 받아보는 관리자 화면이 들어 있습니다.

```
admin-kit/
├─ admin.html                 ← 어드민 대시보드 (파일 더블클릭 시 데모 모드로 바로 동작)
├─ landing-form-example.html  ← 상담 접수 폼 예시 (구글 앱스 스크립트 연동)
├─ Code.gs                    ← 구글 앱스 스크립트 백엔드 코드
└─ SETUP-GUIDE.md             ← 15분 설치 가이드 (구글 시트 → 텔레그램 봇 → 웹 앱 배포)
```

바로 열어보기: `admin-kit/admin.html` (데모 모드) · 설치 안내: `admin-kit/SETUP-GUIDE.md`

---

문의: 템플릿을 판매·수정할 때 이 README를 함께 전달하면 구매자가 바로 사용할 수 있습니다.
