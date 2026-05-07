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
 * Includes rowIndex to facilitate updates.
 */
function getSheetData() {
  const spreadsheetId = '1SHy3EKxM40wS8wFHsDe0WUGUtzxywE6niO-_uI6vPEE'; // Updated with provided ID
  const sheetName = 'Sheet1'; // TODO: User should replace this
  
  try {
    const ss = SpreadsheetApp.openById(spreadsheetId);
    const sheet = ss.getSheetByName(sheetName);
    const data = sheet.getDataRange().getValues();
    
    if (data.length <= 1) return [];

    const headers = data[0];
    const rows = data.slice(1);
    
    return rows.map((row, index) => {
      const obj = { rowIndex: index + 2 }; // +2 because sheet is 1-indexed and has header
      headers.forEach((header, i) => {
        obj[header] = row[i];
      });
      return obj;
    });
  } catch (error) {
    console.error('Error fetching sheet data:', error.message);
    throw new Error('Failed to fetch data from Google Sheet. Check ID and permissions.');
  }
}

/**
 * Returns a unique list of topics from the Google Sheet.
 */
function getTopics() {
  try {
    const data = getSheetData();
    if (!data) return [];
    const topics = [...new Set(data.map(item => item.Topic).filter(Boolean))];
    return topics;
  } catch (error) {
    console.error('Error getting topics:', error.message);
    return [];
  }
}

/**
 * Saves or updates data in the Google Sheet.
 * @param {Array} rowsToUpdate - Array of row objects to save.
 */
function saveSheetData(rowsToUpdate) {
  const spreadsheetId = '1SHy3EKxM40wS8wFHsDe0WUGUtzxywE6niO-_uI6vPEE'; // Updated with provided ID
  const sheetName = 'Sheet1'; // TODO: User should replace this
  
  try {
    const ss = SpreadsheetApp.openById(spreadsheetId);
    const sheet = ss.getSheetByName(sheetName);
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    
    rowsToUpdate.forEach(rowObj => {
      const rowData = headers.map(header => rowObj[header] || '');
      
      if (rowObj.rowIndex) {
        // Update existing row
        sheet.getRange(rowObj.rowIndex, 1, 1, headers.length).setValues([rowData]);
      } else {
        // Append new row
        sheet.appendRow(rowData);
      }
    });
    
    return { success: true };
  } catch (error) {
    console.error('Error saving sheet data:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Inclusion function for CSS and JS files in HTML.
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}
