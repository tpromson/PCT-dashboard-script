function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('PCT Dashboard')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getSheetData() {
  const spreadsheetId = '1SHy3EKxM40wS8wFHsDe0WUGUtzxywE6niO-_uI6vPEE';
  try {
    const ss = SpreadsheetApp.openById(spreadsheetId);
    const sheet = ss.getSheets()[0]; // Grabs the very first tab automatically
    const data = sheet.getDataRange().getValues();
    if (data.length <= 1) return [];
    const headers = data[0];
    return data.slice(1).map((row, index) => {
      const obj = { rowIndex: index + 2 };
      headers.forEach((header, i) => { obj[header] = row[i]; });
      return obj;
    });
  } catch (e) {
    throw new Error("Data Error: " + e.message);
  }
}

function saveSheetData(rowsToUpdate) {
  const spreadsheetId = '1SHy3EKxM40wS8wFHsDe0WUGUtzxywE6niO-_uI6vPEE';
  try {
    const ss = SpreadsheetApp.openById(spreadsheetId);
    const sheet = ss.getSheets()[0]; // Grabs the very first tab automatically
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    rowsToUpdate.forEach(rowObj => {
      const rowData = headers.map(header => rowObj[header] || '');
      if (rowObj.rowIndex) {
        sheet.getRange(rowObj.rowIndex, 1, 1, headers.length).setValues([rowData]);
      } else {
        sheet.appendRow(rowData);
      }
    });
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
}
