/**
 * Serves the HTML file for the web application.
 */
function doGet(e) {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('PCT Dashboard')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Fetches data from a Google Sheet.
 * Replace SPREADSHEET_ID and SHEET_NAME with actual values.
 */
function getSheetData() {
  const spreadsheetId = 'YOUR_SPREADSHEET_ID'; // TODO: User should replace this
  const sheetName = 'Sheet1'; // TODO: User should replace this
  
  try {
    const ss = SpreadsheetApp.openById(spreadsheetId);
    const sheet = ss.getSheetByName(sheetName);
    const data = sheet.getDataRange().getValues();
    
    // Convert 2D array to array of objects (assuming first row is headers)
    const headers = data[0];
    const rows = data.slice(1);
    
    return rows.map(row => {
      const obj = {};
      headers.forEach((header, i) => {
        obj[header] = row[i];
      });
      return obj;
    });
  } catch (error) {
    console.error('Error fetching sheet data:', error.message);
    return null;
  }
}

/**
 * Inclusion function for CSS and JS files in HTML.
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}
