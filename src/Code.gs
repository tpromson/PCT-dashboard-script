function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('PCT Dashboard')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getSheetData() {
  const spreadsheetId = '1SHy3EKxM40wS8wFHsDe0WUGUtzxywE6niO-_uI6vPEE';
  try {
    const ss = SpreadsheetApp.openById(spreadsheetId);
    const sheet = ss.getSheets()[0];
    const data = sheet.getDataRange().getValues();
    if (data.length <= 1) return [];
    const headers = data[0];
    return data.slice(1).map((row, index) => {
      const obj = { rowIndex: index + 2 };
      headers.forEach((header, i) => { obj[header] = row[i]; });
      return obj;
    });
  } catch (e) {
    throw new Error("Data Fetch Error: " + e.message);
  }
}

function saveSheetData(rowsToUpdate) {
  const spreadsheetId = '1SHy3EKxM40wS8wFHsDe0WUGUtzxywE6niO-_uI6vPEE';
  try {
    const ss = SpreadsheetApp.openById(spreadsheetId);
    const sheet = ss.getSheets()[0];
    if (!sheet) throw new Error("Could not find the first sheet tab.");
    
    // Get headers to match columns correctly
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    
    rowsToUpdate.forEach(rowObj => {
      const rowData = headers.map(header => {
        // Ensure we handle the value or default to empty string
        return rowObj[header] !== undefined ? rowObj[header] : '';
      });
      
      if (rowObj.rowIndex && rowObj.rowIndex > 1) {
        // Update existing row
        sheet.getRange(rowObj.rowIndex, 1, 1, headers.length).setValues([rowData]);
      } else {
        // Append new row
        sheet.appendRow(rowData);
      }
    });
    return { success: true };
  } catch (e) {
    console.error("Save Error:", e.message);
    return { success: false, error: e.message };
  }
}
