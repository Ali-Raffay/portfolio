/**
 * Portfolio contact form -> Google Sheet.
 *
 * Paste this into the sheet's Apps Script editor (Extensions > Apps Script),
 * deploy it as a web app, and put the /exec URL in VITE_SHEET_WEBHOOK_URL.
 * Every form submission becomes one row on the "Leads" tab, newest at the top.
 */

const SHEET_NAME = 'Leads';
const HEADERS = ['Received', 'Name', 'Email', 'Service needed', 'Message', 'Status', 'Page'];
const STATUSES = ['New', 'Replied', 'Call booked', 'Won', 'Lost'];
const MAX_LEN = 5000;

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Ignore spam and empty posts without telling the sender why.
    if (data.website || !data.user_email || !data.message) return reply({ ok: false });

    const sheet = getLeadsSheet();
    sheet.insertRowAfter(1); // newest lead sits right under the header
    const clean = (v) => String(v || '').trim().slice(0, MAX_LEN);
    // Strip a leading = + - @ so a submitted value is never run as a formula.
    const safe = (v) => clean(v).replace(/^[=+\-@]+/, '');
    sheet.getRange(2, 1, 1, HEADERS.length).setValues([[
      new Date(),
      safe(data.user_name),
      safe(data.user_email),
      safe(data.subject),
      safe(data.message),
      'New',
      safe(data.page),
    ]]);
    styleRow(sheet, 2);
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

// Opening the URL in a browser shows this, which confirms the deploy works.
function doGet() {
  return reply({ ok: true, message: 'Webhook is live. The contact form posts here.' });
}

function getLeadsSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME, 0);
  if (sheet.getLastRow() === 0) setUp(sheet);
  return sheet;
}

// Header, widths and frozen row. Runs once, the first time a lead arrives.
function setUp(sheet) {
  sheet.getRange(1, 1, 1, HEADERS.length)
    .setValues([HEADERS])
    .setFontWeight('bold')
    .setBackground('#111111')
    .setFontColor('#ffffff');
  sheet.setFrozenRows(1);
  [150, 160, 220, 200, 420, 110, 220].forEach((w, i) => sheet.setColumnWidth(i + 1, w));
}

function styleRow(sheet, row) {
  sheet.getRange(row, 1, 1, HEADERS.length)
    .setVerticalAlignment('top')
    .setFontWeight('normal')
    .setBackground(null)
    .setFontColor(null);
  sheet.getRange(row, 1).setNumberFormat('yyyy-mm-dd hh:mm');
  sheet.getRange(row, 5).setWrap(true);
  sheet.getRange(row, 6).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build()
  );
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor to check the sheet layout without using the website. */
function testWebhook() {
  doPost({ postData: { contents: JSON.stringify({
    user_name: 'Test lead',
    user_email: 'test@example.com',
    subject: 'Workflow audit',
    message: 'Testing the webhook from the Apps Script editor.',
    page: 'apps-script-test',
  }) } });
}
