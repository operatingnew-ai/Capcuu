/**
 * Backend lưu dữ liệu cho web "Theo dõi vận hành Khoa Cấp cứu".
 * Dữ liệu nằm trong Google Sheet của bạn (riêng tư), KHÔNG nằm trên GitHub.
 *
 * Cài đặt (1 lần):
 * 1. Tạo Google Sheet mới -> Tiện ích mở rộng (Extensions) -> Apps Script.
 * 2. Xoá code mẫu, dán toàn bộ file này vào, bấm Lưu.
 * 3. Chạy hàm setup() 1 lần (chọn setup ở thanh trên -> Run), cấp quyền.
 * 4. Vào Project Settings -> Script Properties -> sửa ACCESS_KEY thành mã truy cập của khoa.
 * 5. Deploy -> New deployment -> Web app: Execute as = Me, Who has access = Anyone.
 * 6. Copy Web app URL, dán vào trang "Cài đặt" của web cùng ACCESS_KEY.
 * 7. (Cập nhật ICD hằng ngày) Chạy hàm installDailyTrigger() 1 lần.
 * Khi thay code: Deploy -> Manage deployments -> bút chì -> Version: New version -> Deploy.
 */
var SHEETS = ['Reports', 'ED_Patients', 'Inpatients', 'Roster', 'ICD_Learned', 'ICD_Catalog', 'ICD_Sources', 'Drugs', 'AuditLog'];
var TZ = 'Asia/Ho_Chi_Minh';

function setup() {
  var ss = SpreadsheetApp.getActive();
  SHEETS.forEach(function (n) {
    if (!ss.getSheetByName(n)) ss.insertSheet(n).getRange(1, 1, 1, 2).setValues([['id', 'updatedAt']]);
  });
  var p = PropertiesService.getScriptProperties();
  if (!p.getProperty('ACCESS_KEY')) p.setProperty('ACCESS_KEY', 'doi-ma-nay-' + Math.floor(Math.random() * 1e6));
}

function doGet() {
  return out({ ok: true, msg: 'ED backend đang chạy. Dùng POST.' });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var req = JSON.parse(e.postData.contents);
    var key = PropertiesService.getScriptProperties().getProperty('ACCESS_KEY');
    if (!key || req.key !== key) return out({ ok: false, error: 'Sai mã truy cập' });
    if (req.action === 'ping') return out({ ok: true });
    if (req.action === 'fetchUrl') {
      var res = UrlFetchApp.fetch(req.url, { muteHttpExceptions: true, followRedirects: true });
      if (res.getResponseCode() >= 400) return out({ ok: false, error: 'Nguồn trả lỗi HTTP ' + res.getResponseCode() });
      return out({ ok: true, b64: Utilities.base64Encode(res.getContent()), type: res.getHeaders()['Content-Type'] || '' });
    }
    if (req.action === 'getAll') {
      var data = {};
      SHEETS.forEach(function (n) { if (n !== 'AuditLog') data[n] = readAll(n); });
      return out({ ok: true, data: data });
    }
    lock.waitLock(20000);
    if (req.action === 'upsert') {
      upsert(req.sheet, req.rows || []);
      log(req.user, 'upsert', req.sheet, (req.rows || []).map(function (r) { return r.id; }).join(','));
      return out({ ok: true });
    }
    if (req.action === 'delete') {
      del(req.sheet, req.id);
      log(req.user, 'delete', req.sheet, req.id);
      return out({ ok: true });
    }
    return out({ ok: false, error: 'Action không hợp lệ' });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function sheet(n) {
  if (SHEETS.indexOf(n) < 0) throw 'Sheet không hợp lệ: ' + n;
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(n);
  if (!sh) { sh = ss.insertSheet(n); sh.getRange(1, 1, 1, 2).setValues([['id', 'updatedAt']]); }
  return sh;
}

function readAll(n) {
  var sh = sheet(n), v = sh.getDataRange().getValues();
  if (v.length < 2) return [];
  var h = v[0];
  return v.slice(1).filter(function (r) { return r[0] !== ''; }).map(function (r) {
    var o = {};
    h.forEach(function (k, i) {
      var c = r[i];
      if (typeof c === 'string' && (c.charAt(0) === '{' || c.charAt(0) === '[')) { try { c = JSON.parse(c); } catch (x) {} }
      if (c instanceof Date) c = c.toISOString();
      if (c !== '') o[k] = c;
    });
    return o;
  });
}

function upsert(n, rows) {
  if (!rows.length) return;
  var sh = sheet(n);
  var lastCol = Math.max(sh.getLastColumn(), 2);
  var h = sh.getRange(1, 1, 1, lastCol).getValues()[0];
  rows.forEach(function (r) { Object.keys(r).forEach(function (k) { if (h.indexOf(k) < 0) h.push(k); }); });
  sh.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight('bold');
  var ids = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(function (x) { return String(x[0]); }) : [];
  var now = new Date().toISOString();
  rows.forEach(function (r) {
    r.updatedAt = now;
    var line = h.map(function (k) {
      var c = r[k];
      if (c === undefined || c === null) return '';
      return typeof c === 'object' ? JSON.stringify(c) : c;
    });
    var i = ids.indexOf(String(r.id));
    if (i >= 0) {
      sh.getRange(i + 2, 1, 1, h.length).setNumberFormat('@').setValues([line]);
    } else {
      sh.getRange(sh.getLastRow() + 1, 1, 1, h.length).setNumberFormat('@').setValues([line]);
      ids.push(String(r.id));
    }
  });
}

function del(n, id) {
  var sh = sheet(n);
  if (sh.getLastRow() < 2) return;
  var ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
  for (var i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]) === String(id)) sh.deleteRow(i + 2);
}

function log(user, act, n, ids) {
  sheet('AuditLog').appendRow([Utilities.getUuid(), new Date().toISOString(), user || '', act, n, ids]);
}

function nowVN() {
  return Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd'T'HH:mm:ss");
}

/** Chạy tự động mỗi ngày: tải lại các link ICD đang theo dõi, đánh dấu nếu nội dung thay đổi. */
function dailyCheck() {
  var list = readAll('ICD_Sources');
  list.forEach(function (s) {
    try {
      var res = UrlFetchApp.fetch(s.url, { muteHttpExceptions: true, followRedirects: true });
      s.lastChecked = nowVN();
      s.lastStatus = res.getResponseCode();
      if (res.getResponseCode() < 400) {
        var hash = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, res.getContent()));
        if (s.hash && s.hash !== hash) { s.changed = 'yes'; s.lastChanged = nowVN(); }
        s.hash = hash;
      }
    } catch (e) { s.lastStatus = String(e); s.lastChecked = nowVN(); }
  });
  if (list.length) upsert('ICD_Sources', list);
}

/** Chạy 1 lần để bật kiểm tra hằng ngày lúc 06:00 giờ TP.HCM. */
function installDailyTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'dailyCheck') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('dailyCheck').timeBased().everyDays(1).atHour(6).inTimezone(TZ).create();
  dailyCheck();
}
