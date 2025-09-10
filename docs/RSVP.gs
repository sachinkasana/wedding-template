function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("RSVPs");
  if (!sheet) sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("RSVPs");
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([new Date(), data.name, data.email, data.attendance, data.guests, data.message]);
  return ContentService.createTextOutput("OK").setMimeType(ContentService.MimeType.TEXT);
}