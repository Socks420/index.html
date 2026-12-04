/**
 * Hutchinson Lighting: contact form receiver (Google Workspace / Google Apps Script)
 *
 * What it does: takes a submission from contact.html, emails it to you, and
 * (optionally) adds a row to a Google Sheet. Setup steps are in README.md.
 *
 * To use the Sheet log, create this script from the Sheet itself:
 *   Google Sheet → Extensions → Apps Script.
 */

var TO_ADDRESS = 'info@hutchinsonlighting.com';  // where inquiries are sent
var SUBJECT_PREFIX = 'New inquiry';
var LOG_TO_SHEET = true;                         // false = email only
var SHEET_NAME = 'Inquiries';

function doPost(e) {
  try {
    var p = (e && e.parameter) || {};

    // Spam trap: real visitors never fill the hidden "website" field
    if (p.website) return json_({ result: 'ok' });

    var name = clean_(p.name, 200);
    var email = clean_(p.email, 200);
    var service = clean_(p.service, 200);
    var date = clean_(p.event_date, 200);
    var location = clean_(p.location, 200);
    var message = clean_(p.message, 5000);

    if (!name || !email || !message) return json_({ result: 'error', error: 'Missing required fields' });
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json_({ result: 'error', error: 'Invalid email' });

    var rows = [
      ['Name', name],
      ['Email', email],
      ['Service', service],
      ['Event date', date],
      ['Location', location],
      ['Details', message]
    ];
    var html = '<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">';
    rows.forEach(function (r) {
      if (r[1]) {
        html += '<tr><td style="vertical-align:top;color:#666"><b>' + r[0] + '</b></td>' +
                '<td style="white-space:pre-wrap">' + esc_(r[1]) + '</td></tr>';
      }
    });
    html += '</table>';

    // Reply-To is the visitor, so hitting Reply in Gmail answers them directly
    MailApp.sendEmail({
      to: TO_ADDRESS,
      replyTo: email,
      name: 'Hutchinson Lighting website',
      subject: SUBJECT_PREFIX + ': ' + name + (service ? ' (' + service + ')' : ''),
      htmlBody: html
    });

    if (LOG_TO_SHEET) logToSheet_([new Date(), name, email, service, date, location, message]);

    return json_({ result: 'ok' });
  } catch (err) {
    return json_({ result: 'error', error: String(err) });
  }
}

function logToSheet_(row) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) return;
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Received', 'Name', 'Email', 'Service', 'Event date', 'Location', 'Details']);
    }
    sheet.appendRow(row);
  } catch (err) {
    // Never let a Sheet problem stop the email from going out
  }
}

function clean_(v, max) {
  return String(v == null ? '' : v).replace(/\r/g, '').trim().slice(0, max || 1000);
}

function esc_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
