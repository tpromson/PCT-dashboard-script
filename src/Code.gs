function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('PCT Dashboard')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getSheetData() {
  const spreadsheetId = '1SHy3EKxM40wS8wFHsDe0WUGUtzxywE6niO-_uI6vPEE';
  try {
    const ss = SpreadsheetApp.openById(spreadsheetId);
    if (!ss) throw new Error("Could not open Spreadsheet. Check ID.");
    const sheets = ss.getSheets();
    if (sheets.length === 0) throw new Error("Spreadsheet has no tabs.");
    const sheet = sheets[0];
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
    if (!ss) throw new Error("Could not open Spreadsheet. Check ID.");
    
    const sheets = ss.getSheets();
    if (sheets.length === 0) throw new Error("Spreadsheet has no tabs.");
    const sheet = sheets[0];
    
    // Explicitly check for last column to avoid getRange(1, 1, 1, 0)
    const lastCol = sheet.getLastColumn();
    if (lastCol < 1) throw new Error("The sheet has no columns/headers.");
    
    // Get headers to match columns correctly
    const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    
    rowsToUpdate.forEach(rowObj => {
      const rowData = headers.map(header => {
        return (rowObj[header] !== undefined && rowObj[header] !== null) ? rowObj[header] : '';
      });
      
      if (rowObj.rowIndex && parseInt(rowObj.rowIndex) > 1) {
        // Update existing row
        sheet.getRange(parseInt(rowObj.rowIndex), 1, 1, headers.length).setValues([rowData]);
      } else {
        // Append new row
        sheet.appendRow(rowData);
      }
    });
    
    SpreadsheetApp.flush(); // Force changes to commit
    return { success: true };
  } catch (e) {
    console.error("Save Error:", e.message);
    return { success: false, error: "Save Failed: " + e.message };
  }
}
