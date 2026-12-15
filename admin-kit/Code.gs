/**
 * =============================================================================
 *  상담 접수 · 주문 자동화 API  ·  Google Apps Script (V8)
 * -----------------------------------------------------------------------------
 *  doPost : 랜딩페이지 상담신청 / 판매 프론트 주문
 *           ->  구글시트 저장 + 텔레그램 즉시 알림
 *  doGet  : 어드민 화면 (목록 조회 / 상태·메모 변경)
 *
 *  설치 순서 (자세한 설명은 SETUP-GUIDE.md)
 *   ① 아래 CONFIG 값 채우기 (ADMIN_KEY, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID)
 *   ② 편집기에서 setup() 한 번 실행  ->  시트/헤더 자동 생성
 *   ③ 배포 > 새 배포 > 웹앱 > 액세스: 모든 사용자 > URL 복사
 *   ④ 그 URL 을 어드민 [연동 설정] 과 랜딩페이지 상수에 넣기
 *
 *  버전: 1.1.0
 *   - 1.1.0 : 세부 선택값(상세내역) · 주문 항목 · 템플릿 구분 컬럼 추가,
 *             고객 브라우저가 만든 접수번호를 그대로 사용, 상태값 통합
 * =============================================================================
 */

var CONFIG = {
  /* ── 시트 ─────────────────────────────────────────────────────────────── */
  SHEET_NAME: '상담접수',
  // 시트에 붙은(컨테이너 바인딩) 스크립트면 비워 두세요. 독립 스크립트면 시트 ID 를 넣습니다.
  SPREADSHEET_ID: '',

  /* ── 보안 ─────────────────────────────────────────────────────────────── */
  // 어드민 화면 [연동 설정]의 "관리자 키"와 반드시 같은 값. 배포 전에 꼭 바꾸세요.
  ADMIN_KEY: 'change-this-admin-key',

  /* ── 텔레그램 ─────────────────────────────────────────────────────────── */
  // @BotFather 에서 받은 토큰 (예: 123456789:AAH...)
  TELEGRAM_BOT_TOKEN: 'PUT_YOUR_BOT_TOKEN_HERE',
  // 알림 받을 chat_id (예: 123456789, 또는 -1001234567890)
  TELEGRAM_CHAT_ID: 'PUT_YOUR_CHAT_ID_HERE',
  // 어드민 화면 주소(선택). 넣으면 텔레그램 메시지에 "관리자 화면 열기" 링크가 붙습니다.
  ADMIN_URL: '',

  /* ── 동작 ─────────────────────────────────────────────────────────────── */
  TIMEZONE: 'Asia/Seoul',
  MAX_ITEMS: 500,               // 어드민 화면으로 내려줄 최대 건수
  SEND_TELEGRAM: true
};

/* 시트 컬럼 (1.1.0). 이 순서를 바꾸면 아래 COL 도 같이 바꿔야 합니다. */
var SHEET_HEADERS = [
  '접수번호', '접수시간', '구분', '템플릿', '이름', '연락처', '이메일',
  '문의유형', '예산', '문의내용', '상세내역', '상태', '메모', '유입경로', '수정시간'
];

var COL = {
  ID: 1, CREATED: 2, TYPE: 3, TEMPLATE: 4, NAME: 5, PHONE: 6, EMAIL: 7,
  CATEGORY: 8, BUDGET: 9, MEMO: 10, DETAILS: 11, STATUS: 12, ADMIN_MEMO: 13,
  SOURCE: 14, UPDATED: 15
};

/* 상담(랜딩 9종) 상태값 */
var STATUSES = ['신규접수', '연락완료', '예약확정', '보류'];
/* 주문(판매 프론트) 상태값 */
var ORDER_STATUSES = ['신규문의', '견적발송', '제작중', '납품완료'];
/* 어드민이 보낼 수 있는 전체 상태값 */
var ALL_STATUSES = STATUSES.concat(ORDER_STATUSES);

var STATUS_NEW = '신규접수';
var STATUS_NEW_ORDER = '신규문의';

/* 상세 선택값 중 "문의유형" 으로 올릴 라벨 키워드 (앞에 있는 것이 우선) */
var CATEGORY_HINTS = [
  '관심 시술', '관심 과정', '관심 프로그램', '상담 분야', '공간 유형',
  '희망 매장 형태', '객실', '패키지', '상담 항목', '문의 유형'
];
/* "예산" 으로 올릴 라벨 키워드 */
var BUDGET_HINTS = ['예산대', '예산', '예상 평수', '평수', '하객 규모', '인원'];

/* 개인정보 기본 항목 (상세내역에서 제외) */
var BASIC_KEYS = [
  '이름', '성함', '연락처', '휴대폰', '이메일', '회사명', '회사', '담당자 이름',
  '업무 이메일', 'phone', 'name', 'email', 'tel', 'agree'
];

/* payload 최상위로 오는 시스템 키 (상세내역에서 제외) */
var SYSTEM_KEYS = [
  'type', 'kind', 'template', 'templateName', 'brand', 'receipt', 'receiptId',
  'source', 'memo', 'message', 'note', 'content', 'inquiry', 'details',
  'category', 'service', 'subject', 'budget', 'price', 'company', 'createdAt',
  'context', 'fields', 'package', 'packageName', 'domain', 'domainName'
];


/* =============================================================================
 *  1. 웹앱 진입점
 * ===========================================================================*/

/**
 * 접수 (랜딩페이지·판매 프론트 -> POST)
 * body 는 JSON, x-www-form-urlencoded, 일반 폼 전송 모두 허용합니다.
 */
function doPost(e) {
  try {
    var data = parsePayload_(e);
    var kind = pick_(data, ['type', 'kind']);
    if (kind === 'order') return handleOrder_(data);
    return handleConsult_(data);
  } catch (err) {
    console.error('doPost error: ' + (err && err.stack ? err.stack : err));
    return jsonOut_({
      ok: false,
      error: '접수 처리 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
      detail: (err && err.message) ? err.message : String(err)
    });
  }
}

/** 랜딩페이지 상담 접수 */
function handleConsult_(data) {
  var name = pick_(data, ['name', '이름', '성함', 'username', 'contactName']);
  var phoneRaw = pick_(data, ['phone', 'tel', 'telephone', 'mobile', 'phoneNumber', '연락처', '휴대폰', '연락처번호']);
  var email = pick_(data, ['email', '이메일', 'mail', '업무 이메일']);
  var category = pick_(data, ['category', 'service', 'subject', '문의유형', '관심서비스', '상담유형']);
  var budget = pick_(data, ['budget', '예산', 'price', '예산범위']);
  var memo = pick_(data, ['memo', 'message', 'note', 'content', 'inquiry', 'details', '문의내용', '상담내용']);
  var source = pick_(data, ['source', 'utm_source', 'page', 'landing', '유입경로']);
  var template = pick_(data, ['template', 'templateName', '템플릿']);
  var company = pick_(data, ['company', '회사명', '회사']);

  var checked = checkRequired_(name, phoneRaw);
  if (!checked.ok) return jsonOut_({ ok: false, error: checked.error });

  var fields = detailFields_(data);
  if (!category) category = matchHint_(fields, CATEGORY_HINTS);
  if (!budget) budget = matchHint_(fields, BUDGET_HINTS);
  if (!memo) memo = pick_(data, ['궁금한 점', '요청 사항', '문의 내용']);
  if (!email && fields['업무 이메일']) email = fields['업무 이메일'];

  return saveLead_({
    type: '상담',
    template: template,
    name: checked.name,
    phone: checked.phone,
    email: email,
    category: category || '일반상담',
    budget: budget,
    memo: memo,
    source: source || (template ? '랜딩페이지 · ' + template : '랜딩페이지'),
    status: STATUS_NEW,
    details: buildDetails_(fields, { '회사명': company }),
    clientReceipt: pick_(data, ['receipt', 'receiptId', '접수번호'])
  });
}

/** 판매 프론트(store.html) 주문 접수 */
function handleOrder_(data) {
  var name = pick_(data, ['name', '이름', '성함', 'contactName']);
  var phoneRaw = pick_(data, ['phone', 'tel', 'mobile', '연락처']);
  var email = pick_(data, ['email', '이메일']);
  var memo = pick_(data, ['memo', 'message', '문의내용']);
  var source = pick_(data, ['source', '유입경로']);
  var templateName = pick_(data, ['templateName']);
  var templateNo = pick_(data, ['template']);
  var packageName = pick_(data, ['packageName']);
  var domain = pick_(data, ['domainName']);
  var domainChoice = pick_(data, ['domain']);

  var checked = checkRequired_(name, phoneRaw);
  if (!checked.ok) return jsonOut_({ ok: false, error: checked.error });

  var extras = {};
  if (packageName) extras['패키지'] = packageName;
  if (domain) extras['희망 도메인'] = domain;
  if (domainChoice === 'has' && domain) extras['도메인 상태'] = '보유';
  if (domainChoice === 'none') extras['도메인 상태'] = '미보유 (구매 상담)';

  var fields = detailFields_(data);
  var category = templateName ? templateName : '템플릿 미정';
  if (packageName) category += ' / ' + packageName;

  return saveLead_({
    type: '주문',
    template: templateNo,
    name: checked.name,
    phone: checked.phone,
    email: email,
    category: category,
    budget: packageName,
    memo: memo,
    source: source || 'store.html',
    status: STATUS_NEW_ORDER,
    details: buildDetails_(fields, extras),
    clientReceipt: pick_(data, ['receipt', 'receiptId', '접수번호'])
  });
}

/** 검증 */
function checkRequired_(name, phoneRaw) {
  if (!name) return { ok: false, error: '이름을 입력해 주세요.' };
  var phone = normalizePhone_(phoneRaw);
  if (!phone || countDigits_(phone) < 8) {
    return { ok: false, error: '연락처를 정확히 입력해 주세요.' };
  }
  if (name.length > 60) name = name.slice(0, 60);
  if (phone.length > 30) phone = phone.slice(0, 30);
  return { ok: true, name: name, phone: phone };
}

/** 공통 저장 + 알림 */
function saveLead_(lead) {
  var email = lead.email || '';
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) email = '';

  var category = lead.category || (lead.type === '주문' ? '일반주문' : '일반상담');
  var budget = lead.budget || '';
  var memo = lead.memo || '';
  var source = lead.source || '';
  var details = lead.details || '';
  var template = lead.template || '';

  if (category.length > 60) category = category.slice(0, 60);
  if (budget.length > 60) budget = budget.slice(0, 60);
  if (memo.length > 2000) memo = memo.slice(0, 2000);
  if (source.length > 300) source = source.slice(0, 300);
  if (details.length > 4000) details = details.slice(0, 4000);
  if (template.length > 60) template = template.slice(0, 60);

  var lock = LockService.getScriptLock();
  lock.waitLock(30000); // 동시 신청이 겹쳐도 접수번호가 중복되지 않게
  var receiptId, createdAt;
  try {
    var sheet = getSheet_();
    var now = new Date();
    createdAt = formatDateTime_(now);
    receiptId = uniqueReceipt_(sheet, lead.clientReceipt, now);

    var row = [
      receiptId, createdAt, lead.type || '상담', template,
      lead.name, lead.phone, email, category, budget,
      memo, details, lead.status || STATUS_NEW, '', source, createdAt
    ];

    var targetRow = sheet.getLastRow() + 1;
    var range = sheet.getRange(targetRow, 1, 1, SHEET_HEADERS.length);
    range.setNumberFormat('@'); // 날짜/전화번호가 숫자로 바뀌지 않게 텍스트로 저장
    range.setValues([row]);
  } finally {
    lock.releaseLock();
  }

  var notice = null;
  if (CONFIG.SEND_TELEGRAM) {
    notice = sendTelegram_(buildTelegramMessage_({
      receiptId: receiptId, createdAt: createdAt, name: lead.name, phone: lead.phone,
      category: category, budget: budget, memo: memo, source: source, details: details
    }));
  }

  return jsonOut_({
    ok: true,
    receiptId: receiptId,
    status: lead.status || STATUS_NEW,
    createdAt: createdAt,
    message: lead.type === '주문'
      ? '의뢰가 접수되었습니다. 순차적으로 연락드리겠습니다.'
      : '상담 신청이 접수되었습니다. 빠르게 연락드리겠습니다.',
    telegram: notice && notice.sent ? 'sent' : 'skipped'
  });
}

/**
 * 어드민 API (GET)
 *   ?action=ping                        연결 확인
 *   ?action=list&key=ADMIN_KEY          목록 (template, type, since 로 거르기 가능)
 *   ?action=updateStatus&key=ADMIN_KEY&receiptId=..&status=..&memo=..
 *   &callback=fn  을 붙이면 JSONP 로 응답 (CORS 가 막히는 정적 페이지용)
 */
function doGet(e) {
  var p = (e && e.parameter) || {};
  var callback = '';
  if (p.callback && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(String(p.callback))) {
    callback = String(p.callback);
  }
  var action = String(p.action || '').trim();

  try {
    if (!action) {
      return jsonOut_({
        ok: true, service: 'consult-admin-api', version: '1.1.0',
        time: formatDateTime_(new Date()),
        message: '정상 동작 중입니다. action=list 로 목록을 조회하세요.'
      }, callback);
    }

    if (action === 'ping') {
      var sheet = getSheet_();
      return jsonOut_({
        ok: true, sheet: sheet.getName(),
        count: Math.max(0, sheet.getLastRow() - 1),
        time: formatDateTime_(new Date()),
        notice: adminKeyNotice_()
      }, callback);
    }

    if (!checkKey_(p)) {
      return jsonOut_({ ok: false, error: '관리자 키가 올바르지 않습니다.' }, callback);
    }

    if (action === 'list') {
      var items = listItems_(p);
      return jsonOut_({
        ok: true, items: items, count: items.length,
        time: formatDateTime_(new Date()),
        statuses: STATUSES,
        orderStatuses: ORDER_STATUSES,
        notice: adminKeyNotice_()
      }, callback);
    }

    if (action === 'updateStatus') {
      return jsonOut_(updateStatus_(p), callback);
    }

    return jsonOut_({ ok: false, error: '알 수 없는 action 입니다: ' + action }, callback);
  } catch (err) {
    console.error('doGet error: ' + (err && err.stack ? err.stack : err));
    return jsonOut_({
      ok: false,
      error: '요청 처리 중 오류가 발생했습니다.',
      detail: (err && err.message) ? err.message : String(err)
    }, callback);
  }
}


/* =============================================================================
 *  2. 어드민 API 구현
 * ===========================================================================*/

function listItems_(p) {
  var sheet = getSheet_();
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];

  var wantTemplate = String(p.template || '').trim();
  var wantType = String(p.type || '').trim();

  var values = sheet.getRange(2, 1, lastRow - 1, SHEET_HEADERS.length).getValues();
  var items = [];
  for (var i = 0; i < values.length; i++) {
    var r = values[i];
    var id = cellText_(r[COL.ID - 1]);
    if (!id) continue;

    var item = {
      row: i + 2,
      receiptId: id,
      createdAt: cellText_(r[COL.CREATED - 1]),
      type: cellText_(r[COL.TYPE - 1]),
      template: cellText_(r[COL.TEMPLATE - 1]),
      name: cellText_(r[COL.NAME - 1]),
      phone: cellText_(r[COL.PHONE - 1]),
      email: cellText_(r[COL.EMAIL - 1]),
      category: cellText_(r[COL.CATEGORY - 1]),
      budget: cellText_(r[COL.BUDGET - 1]),
      memo: cellText_(r[COL.MEMO - 1]),
      details: cellText_(r[COL.DETAILS - 1]),
      status: cellText_(r[COL.STATUS - 1]) || STATUS_NEW,
      adminMemo: cellText_(r[COL.ADMIN_MEMO - 1]),
      source: cellText_(r[COL.SOURCE - 1]),
      updatedAt: cellText_(r[COL.UPDATED - 1])
    };

    if (wantTemplate && item.template.indexOf(wantTemplate) === -1) continue;
    if (wantType && item.type !== wantType) continue;
    items.push(item);
  }
  items.reverse(); // 최신 접수가 위로
  return items.slice(0, CONFIG.MAX_ITEMS);
}

function updateStatus_(p) {
  var receiptId = String(p.receiptId || '').trim();
  var status = String(p.status || '').trim();
  var hasMemo = Object.prototype.hasOwnProperty.call(p, 'memo');

  if (!receiptId) return { ok: false, error: 'receiptId 가 필요합니다.' };
  if (status && ALL_STATUSES.indexOf(status) === -1) {
    return { ok: false, error: '허용되지 않은 상태입니다: ' + status + ' (가능: ' + ALL_STATUSES.join(', ') + ')' };
  }

  var sheet = getSheet_();
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return { ok: false, error: '해당 접수번호를 찾을 수 없습니다.' };

  var ids = sheet.getRange(2, COL.ID, lastRow - 1, 1).getValues();
  var rowNum = 0;
  for (var i = 0; i < ids.length; i++) {
    if (String(ids[i][0]).trim() === receiptId) { rowNum = i + 2; break; }
  }
  if (!rowNum) return { ok: false, error: '해당 접수번호를 찾을 수 없습니다: ' + receiptId };

  var nowText = formatDateTime_(new Date());
  if (status) sheet.getRange(rowNum, COL.STATUS).setValue(status);
  if (hasMemo) sheet.getRange(rowNum, COL.ADMIN_MEMO).setValue(String(p.memo || '').slice(0, 1000));
  sheet.getRange(rowNum, COL.UPDATED).setValue(nowText);
  SpreadsheetApp.flush();

  return {
    ok: true,
    receiptId: receiptId,
    status: status || cellText_(sheet.getRange(rowNum, COL.STATUS).getValue()),
    memo: cellText_(sheet.getRange(rowNum, COL.ADMIN_MEMO).getValue()),
    updatedAt: nowText
  };
}

function adminKeyNotice_() {
  if (CONFIG.ADMIN_KEY === 'change-this-admin-key') {
    return '관리자 키가 기본값입니다. Code.gs 의 ADMIN_KEY 와 어드민 화면 설정의 키를 같은 새 값으로 바꾸세요.';
  }
  return '';
}

function checkKey_(p) {
  var given = String(p.key || p.adminKey || '');
  var expected = String(CONFIG.ADMIN_KEY || '');
  if (!expected) return true; // 키를 비워두면 검사 생략 (권장하지 않음)
  if (given.length !== expected.length) return false;
  var diff = 0;
  for (var i = 0; i < given.length; i++) diff |= given.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}


/* =============================================================================
 *  3. 상세 선택값 처리
 * ===========================================================================*/

/** fields 객체(라벨: 값)를 평평한 맵으로 */
function detailFields_(data) {
  var out = {};
  var raw = data.fields;
  if (raw && typeof raw === 'object') {
    for (var k in raw) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) continue;
      var v = raw[k];
      if (v === null || v === undefined) continue;
      if (typeof v === 'object') continue;
      var text = String(v).trim();
      if (!text || text === 'undefined' || text === 'null' || text === '선택 안 함') continue;
      out[String(k).trim()] = text;
    }
  }
  // 최상위에 흩어져 있는 상세 항목도 받아 줍니다 (fields 없이 보내는 페이지 대비)
  for (var key in data) {
    if (!Object.prototype.hasOwnProperty.call(data, key)) continue;
    if (SYSTEM_KEYS.indexOf(key) !== -1) continue;
    if (BASIC_KEYS.indexOf(key) !== -1) continue;
    var val = data[key];
    if (val === null || val === undefined || typeof val === 'object') continue;
    var s = String(val).trim();
    if (!s) continue;
    if (out[key]) continue;
    out[key] = s;
  }
  return out;
}

/** 힌트 키워드에 맞는 값을 하나 골라 줍니다 */
function matchHint_(fields, hints) {
  for (var i = 0; i < hints.length; i++) {
    var hint = hints[i];
    for (var key in fields) {
      if (!Object.prototype.hasOwnProperty.call(fields, key)) continue;
      if (key.indexOf(hint) !== -1 && fields[key]) return fields[key];
    }
  }
  return '';
}

/** 상세내역 문자열 ("라벨: 값" 줄바꿈) */
function buildDetails_(fields, extras) {
  var lines = [];
  var used = {};

  function push(label, value) {
    if (!label || value === null || value === undefined) return;
    var v = String(value).trim();
    if (!v) return;
    lines.push(label + ': ' + v);
    used[label] = true;
  }

  // 상세 항목 먼저 (기본 인적사항은 제외)
  for (var key in fields) {
    if (!Object.prototype.hasOwnProperty.call(fields, key)) continue;
    if (BASIC_KEYS.indexOf(key) !== -1) continue;
    push(key, fields[key]);
  }
  if (extras) {
    for (var e in extras) {
      if (!Object.prototype.hasOwnProperty.call(extras, e)) continue;
      push(e, extras[e]);
    }
  }
  return lines.join('\n');
}


/* =============================================================================
 *  4. 시트 처리
 * ===========================================================================*/

function getSpreadsheet_() {
  if (CONFIG.SPREADSHEET_ID) return SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  var active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;
  throw new Error('스프레드시트를 찾을 수 없습니다. CONFIG.SPREADSHEET_ID 를 입력해 주세요.');
}

function getSheet_() {
  var ss = getSpreadsheet_();
  var sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) return setupSheet_(ss);
  if (sheet.getLastRow() === 0) writeHeader_(sheet);
  else ensureHeader_(sheet);
  return sheet;
}

function setupSheet_(ss) {
  var sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  writeHeader_(sheet);
  return sheet;
}

/** 헤더가 예전 버전이면 새 헤더로 맞춰 줍니다 (데이터 없는 새 시트 기준) */
function ensureHeader_(sheet) {
  var current = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0];
  var same = true;
  for (var i = 0; i < SHEET_HEADERS.length; i++) {
    if (cellText_(current[i]) !== SHEET_HEADERS[i]) { same = false; break; }
  }
  if (!same) writeHeader_(sheet);
}

function writeHeader_(sheet) {
  var range = sheet.getRange(1, 1, 1, SHEET_HEADERS.length);
  range.setNumberFormat('@');
  range.setValues([SHEET_HEADERS]);
  range.setFontWeight('bold')
    .setBackground('#eef2ff')
    .setFontColor('#3730a3')
    .setVerticalAlignment('middle');
  sheet.setFrozenRows(1);
  sheet.setRowHeight(1, 34);

  var widths = [160, 150, 70, 150, 90, 130, 190, 190, 130, 300, 300, 90, 200, 130, 150];
  for (var i = 0; i < widths.length; i++) sheet.setColumnWidth(i + 1, widths[i]);
  sheet.getRange(1, COL.MEMO, Math.max(sheet.getMaxRows() - 1, 1), 2).setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP);
}

/**
 * 접수번호: 고객 브라우저가 만든 번호(REQ-…/ORD-…)를 그대로 쓰고,
 * 없거나 이미 쓰였으면 REQ-YYYYMMDD-NNNN 으로 새로 만듭니다.
 */
function uniqueReceipt_(sheet, clientReceipt, now) {
  var used = {};
  var lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    var ids = sheet.getRange(2, COL.ID, lastRow - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) {
      var v = String(ids[i][0]).trim();
      if (v) used[v] = true;
    }
  }

  var given = String(clientReceipt || '').trim().toUpperCase();
  if (/^[A-Z]{2,5}-\d{8}-[A-Z0-9]{2,8}$/.test(given) && !used[given]) return given;

  var stamp = Utilities.formatDate(now, CONFIG.TIMEZONE, 'yyyyMMdd');
  var prefix = 'REQ-' + stamp + '-';
  var seq = 1;
  for (var id in used) {
    if (id.indexOf(prefix) === 0) {
      var n = parseInt(id.slice(prefix.length), 10);
      if (!isNaN(n) && n >= seq) seq = n + 1;
    }
  }
  var candidate = prefix + pad_(seq, 4);
  while (used[candidate]) {
    seq++;
    candidate = prefix + pad_(seq, 4);
  }
  return candidate;
}

function pad_(n, width) {
  var s = String(n);
  while (s.length < width) s = '0' + s;
  return s;
}


/* =============================================================================
 *  5. 텔레그램 알림
 * ===========================================================================*/

function buildTelegramMessage_(d) {
  var lines = [];
  lines.push('🔔 <b>새 접수가 도착했습니다</b>');
  lines.push('────────────────────');
  lines.push('🧾 접수번호  <code>' + esc_(d.receiptId) + '</code>');
  lines.push('👤 이름      ' + esc_(d.name));
  lines.push('📞 연락처    ' + esc_(d.phone));
  lines.push('🗂 문의유형  ' + esc_(d.category || '일반상담'));
  if (d.budget && d.budget !== '-') lines.push('💰 금액      ' + esc_(d.budget));
  if (d.memo) lines.push('📝 문의내용  ' + esc_(truncate_(d.memo, 300)));
  if (d.details) lines.push('📋 상세내역  ' + esc_(truncate_(d.details, 400)));
  if (d.source) lines.push('📍 유입경로  ' + esc_(truncate_(d.source, 80)));
  lines.push('🕒 접수시간  ' + esc_(d.createdAt) + ' (KST)');
  if (CONFIG.ADMIN_URL) lines.push('🔗 <a href="' + esc_(CONFIG.ADMIN_URL) + '">어드민 열기</a>');
  return lines.join('\n');
}

/**
 * 텔레그램 전송. 토큰/chat_id 가 placeholder 면 조용히 건너뜁니다.
 * 알림 실패가 접수 자체를 막지 않도록 항상 결과만 돌려줍니다.
 */
function sendTelegram_(html) {
  var token = String(CONFIG.TELEGRAM_BOT_TOKEN || '').trim();
  var chatId = String(CONFIG.TELEGRAM_CHAT_ID || '').trim();

  if (!isRealToken_(token) || !isRealChatId_(chatId)) {
    console.log('텔레그램 알림 건너뜀: TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID 를 설정하세요.');
    return { sent: false, reason: 'not-configured' };
  }

  var url = 'https://api.telegram.org/bot' + token + '/sendMessage';
  var payload = {
    chat_id: chatId,
    text: html,
    parse_mode: 'HTML',
    disable_web_page_preview: true
  };

  try {
    var res = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });
    var code = res.getResponseCode();
    if (code === 200) return { sent: true };

    var body = res.getContentText();
    console.error('텔레그램 전송 실패 (' + code + '): ' + body);
    // 잘못된 HTML 태그 때문에 실패하면 태그 없이 한 번 더 시도
    if (code === 400 && body.indexOf('parse') !== -1) {
      payload.parse_mode = '';
      payload.text = html.replace(/<[^>]+>/g, '');
      var retry = UrlFetchApp.fetch(url, {
        method: 'post',
        contentType: 'application/json',
        payload: JSON.stringify(payload),
        muteHttpExceptions: true
      });
      if (retry.getResponseCode() === 200) return { sent: true };
    }
    return { sent: false, reason: 'http-' + code };
  } catch (err) {
    console.error('텔레그램 전송 예외: ' + err);
    return { sent: false, reason: 'exception' };
  }
}

function isRealToken_(token) {
  if (!token || token.indexOf('PUT_YOUR') !== -1) return false;
  return /^\d{6,}:[A-Za-z0-9_-]{20,}$/.test(token);
}

function isRealChatId_(chatId) {
  if (!chatId || chatId.indexOf('PUT_YOUR') !== -1) return false;
  return /^-?\d{5,20}$/.test(chatId);
}


/* =============================================================================
 *  6. 유틸리티
 * ===========================================================================*/

function jsonOut_(obj, callback) {
  var text = callback ? (callback + '(' + JSON.stringify(obj) + ');') : JSON.stringify(obj);
  var out = ContentService.createTextOutput(text);
  out.setMimeType(callback ? ContentService.MimeType.JAVASCRIPT : ContentService.MimeType.JSON);
  return out;
}

function parsePayload_(e) {
  var body = {};
  var raw = '';
  if (e && e.postData && e.postData.contents) raw = String(e.postData.contents).trim();

  if (raw) {
    if (raw.charAt(0) === '{' || raw.charAt(0) === '[') {
      try { body = JSON.parse(raw) || {}; } catch (err) { body = {}; }
    }
    if (!body || Object.keys(body).length === 0) {
      body = {};
      var pairs = raw.split('&');
      for (var i = 0; i < pairs.length; i++) {
        if (!pairs[i]) continue;
        var eq = pairs[i].indexOf('=');
        var k = eq < 0 ? pairs[i] : pairs[i].slice(0, eq);
        var v = eq < 0 ? '' : pairs[i].slice(eq + 1);
        try {
          body[decodeURIComponent(k.replace(/\+/g, ' '))] = decodeURIComponent(v.replace(/\+/g, ' '));
        } catch (err2) { /* 잘못된 인코딩은 무시 */ }
      }
    }
  }

  if (e && e.parameter) {
    for (var key in e.parameter) {
      if (body[key] === undefined || body[key] === '') body[key] = e.parameter[key];
    }
  }
  return body || {};
}

function pick_(obj, keys) {
  if (!obj) return '';
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    if (Object.prototype.hasOwnProperty.call(obj, k)) {
      var v = obj[k];
      if (v === null || v === undefined) continue;
      var s = String(v).trim();
      if (s !== '' && s !== 'undefined' && s !== 'null') return s;
    }
  }
  return '';
}

function normalizePhone_(raw) {
  var s = String(raw || '').trim().replace(/[^\d+\-]/g, '');
  s = s.replace(/-{2,}/g, '-').replace(/^-+|-+$/g, '');
  return s;
}

function countDigits_(s) {
  var m = String(s || '').match(/\d/g);
  return m ? m.length : 0;
}

function formatDateTime_(date) {
  return Utilities.formatDate(date, CONFIG.TIMEZONE, 'yyyy-MM-dd HH:mm:ss');
}

function cellText_(v) {
  if (v === null || v === undefined) return '';
  if (Object.prototype.toString.call(v) === '[object Date]') {
    return Utilities.formatDate(v, CONFIG.TIMEZONE, 'yyyy-MM-dd HH:mm:ss');
  }
  return String(v).trim();
}

function truncate_(s, len) {
  s = String(s || '').replace(/\s+/g, ' ').trim();
  return s.length > len ? s.slice(0, len - 1) + '…' : s;
}

function esc_(s) {
  return String(s === null || s === undefined ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}


/* =============================================================================
 *  7. 설치·테스트용 함수 (편집기에서 직접 실행)
 * ===========================================================================*/

/** 시트/헤더를 준비하고 현재 설정 상태를 로그로 보여줍니다. */
function setup() {
  var sheet = getSheet_();
  var tokenOk = isRealToken_(String(CONFIG.TELEGRAM_BOT_TOKEN || '').trim());
  var chatOk = isRealChatId_(String(CONFIG.TELEGRAM_CHAT_ID || '').trim());

  console.log('=== 상담 접수 API 설정 상태 (v1.1.0) ===');
  console.log('시트: ' + sheet.getName() + ' / 현재 ' + Math.max(0, sheet.getLastRow() - 1) + '건');
  console.log('컬럼: ' + SHEET_HEADERS.join(' | '));
  console.log('관리자 키: ' + (CONFIG.ADMIN_KEY === 'change-this-admin-key' ? '⚠ 기본값 (꼭 변경 권장)' : '설정됨'));
  console.log('텔레그램 토큰: ' + (tokenOk ? '설정됨' : '⚠ 미설정 (알림 건너뜀)'));
  console.log('텔레그램 chat_id: ' + (chatOk ? '설정됨' : '⚠ 미설정 (알림 건너뜀)'));
  console.log('다음 단계: 배포 > 새 배포 > 웹앱 > 액세스 "모든 사용자"');
  return 'setup 완료';
}

/** 텔레그램 연결만 따로 확인합니다. */
function testTelegram() {
  var res = sendTelegram_([
    '🔔 <b>텔레그램 알림 테스트</b>',
    '────────────────────',
    '연결이 정상입니다. 이제 새 상담이 들어오면 이 대화로 알림이 옵니다.',
    '🕒 ' + formatDateTime_(new Date()) + ' (KST)'
  ].join('\n'));
  console.log(res.sent ? '텔레그램 전송 성공 ✅' : '텔레그램 전송 실패 ❌ ' + (res.reason || ''));
  return res;
}

/** 가짜 상담 1건을 시트에 넣어 전체 흐름(저장 + 알림)을 확인합니다. */
function testSubmit() {
  var fake = {
    postData: {
      contents: JSON.stringify({
        name: '테스트고객',
        phone: '010-0000-0000',
        email: 'test@example.com',
        template: '01-clinic-beauty.html',
        category: '랜딩페이지 제작',
        budget: '300만원대',
        memo: 'testSubmit() 으로 생성된 테스트 접수입니다. 삭제해도 됩니다.',
        source: 'apps-script-test',
        fields: { '관심 시술': '보톡스 · 필러', '희망 상담 시간': '평일 오후' }
      })
    },
    parameter: {}
  };
  var out = doPost(fake);
  console.log(out.getContent());
  return out.getContent();
}

/** 스프레드시트 메뉴 (이 스크립트가 시트에 붙어 있는 경우) */
function onOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu('🔔 상담 알림')
      .addItem('시트 준비 / 설정 확인', 'setup')
      .addItem('텔레그램 테스트', 'testTelegram')
      .addItem('테스트 접수 1건 넣기', 'testSubmit')
      .addToUi();
  } catch (err) {
    // 독립 스크립트에서는 메뉴를 만들 수 없으므로 무시
  }
}
