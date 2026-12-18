/**
 * Google Apps Script – استقبال نتائج الاختبار في Google Sheets
 * الخطوات: أنشئ Google Sheet جديد > الإضافات (Extensions) > Apps Script > الصق هذا الكود
 * ثم Deploy > New deployment > Web app
 *   Execute as: Me   |   Who has access: Anyone
 * انسخ رابط /exec وضعه في CONFIG.ENDPOINT داخل index.html
 */
function sheet_(name, header) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(header); sh.setFrozenRows(1); }
  return sh;
}

function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (d.type === 'event') {
      sheet_('Events', ['الوقت', 'معرّف الجلسة', 'الاسم', 'الرقم', 'الحدث', 'ثانية من البدء', 'مدة الغياب'])
        .appendRow([new Date(), d.sid, d.name, d.no, d.k, d.s, d.d]);
    } else if (d.type === 'final') {
      var sh = sheet_('Results', ['الوقت', 'معرّف الجلسة', 'الاسم', 'الرقم', 'الدرجة', 'من', 'المدة (ثانية)', 'انتهى الوقت', 'عدد المخالفات', 'ملخص المخالفات', 'الإجابات', 'المتصفح']);
      var last = sh.getLastRow();
      var ids = last > 1 ? sh.getRange(2, 2, last - 1, 1).getValues().map(function (r) { return r[0]; }) : [];
      if (ids.indexOf(d.sid) < 0) {
        var names = {left_tab:'غادر التبويب', lost_focus:'خرج من النافذة', copy:'نسخ', cut:'قص', paste:'لصق',
          right_click:'زر أيمن', print:'طباعة', printscreen:'PrintScreen', screenshot_shortcut:'لقطة شاشة', devtools:'أدوات المطور'};
        var cnt = {}, total = 0;
        (d.events || []).forEach(function (x) {
          if (x.k === 'back') return;
          cnt[x.k] = (cnt[x.k] || 0) + 1; total++;
        });
        var summary = Object.keys(cnt).map(function (k) { return (names[k] || k) + ' ×' + cnt[k]; }).join('، ');
        sh.appendRow([new Date(), d.sid, d.name, d.no, d.score, d.total, d.seconds, d.auto ? 'نعم' : 'لا',
          total, summary || 'لا شيء', JSON.stringify(d.answers), d.ua]);
      }
    }
  } finally { lock.releaseLock(); }
  return ContentService.createTextOutput('ok');
}

function doGet() { return ContentService.createTextOutput('running'); }
