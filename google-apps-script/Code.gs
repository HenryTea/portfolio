// Paste this into your Google Sheet: Extensions -> Apps Script -> Code.gs
// Sheet: https://docs.google.com/spreadsheets/d/1astRHGkEKvKcwOiMz6O78xeaucLf6MtsStjzJP8wdLA/edit
// Then click Deploy -> New deployment -> Web app
//   Execute as: Me
//   Who has access: Anyone
// Copy the Web app URL into .env as VITE_GOOGLE_SHEET_WEBHOOK_URL

const SHEET_ID = '1astRHGkEKvKcwOiMz6O78xeaucLf6MtsStjzJP8wdLA'

function doPost(e) {
  try {
    const ss = SpreadsheetApp.openById(SHEET_ID)
    const sheet = ss.getSheets()[0]

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Name', 'Email', 'Phone', 'Message'])
    }

    const params = e.parameter || {}
    let data = params

    if (e.postData && e.postData.contents && e.postData.type === 'application/json') {
      data = JSON.parse(e.postData.contents)
    }

    sheet.appendRow([
      new Date(),
      data.name || '',
      data.email || '',
      data.phone || 'Not provided',
      data.message || '',
    ])

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON
    )
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON)
  }
}
