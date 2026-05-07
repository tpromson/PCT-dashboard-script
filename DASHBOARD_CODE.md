# PCT Dashboard Project Code

This file contains the complete, up-to-date code for your PCT Dashboard. You can copy these sections directly into your Google Apps Script editor.

---

## 1. Code.gs
**Instructions:** Create a Script file named `Code.gs` (or use the existing one) and paste the following:

```javascript
/**
 * PCT Dashboard - Server Side
 * Version: 2.1 (Ultra-Safe)
 */

const CONFIG = {
  spreadsheetId: '1SHy3EKxM40wS8wFHsDe0WUGUtzxywE6niO-_uI6vPEE',
  defaultSheetName: 'Sheet1'
};

function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('PCT Dashboard')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Helper to get the correct sheet object safely
 */
function getTargetSheet() {
  const ss = SpreadsheetApp.openById(CONFIG.spreadsheetId);
  if (!ss) throw new Error("Spreadsheet not found. Check ID.");
  
  // Try to find by name first, then fallback to first tab
  let sheet = ss.getSheetByName(CONFIG.defaultSheetName);
  if (!sheet) {
    sheet = ss.getSheets()[0];
  }
  
  if (!sheet) throw new Error("No sheet tabs found in this spreadsheet.");
  return sheet;
}

function getSheetData() {
  try {
    const sheet = getTargetSheet();
    const data = sheet.getDataRange().getValues();
    
    if (data.length <= 1) return [];
    
    const headers = data[0];
    return data.slice(1).map((row, index) => {
      const obj = { rowIndex: index + 2 };
      headers.forEach((header, i) => { 
        if (header) obj[header] = row[i]; 
      });
      return obj;
    });
  } catch (e) {
    console.error("Fetch Error:", e.message);
    throw new Error(e.message);
  }
}

function saveSheetData(rowsToUpdate) {
  try {
    const sheet = getTargetSheet();
    const lastCol = sheet.getLastColumn();
    
    if (lastCol < 1) throw new Error("Sheet has no columns or headers.");
    
    // Get headers to ensure we save data to the right columns
    const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    
    rowsToUpdate.forEach(rowObj => {
      // Map row object values to the correct column index based on headers
      const rowData = headers.map(header => {
        return (rowObj[header] !== undefined && rowObj[header] !== null) ? rowObj[header] : "";
      });
      
      const rIndex = parseInt(rowObj.rowIndex);
      
      if (rIndex && rIndex > 1) {
        // Update existing row
        sheet.getRange(rIndex, 1, 1, headers.length).setValues([rowData]);
      } else {
        // Add as a new row
        sheet.appendRow(rowData);
      }
    });
    
    SpreadsheetApp.flush(); // Force Google to finish the save
    return { success: true };
    
  } catch (e) {
    console.error("Save Error:", e.message);
    return { success: false, error: e.message };
  }
}
```

---

## 2. Index.html
**Instructions:** Create an HTML file named `Index` (exactly as shown) and paste the following:

```html
<!DOCTYPE html>
<html>
  <head>
    <base target="_top">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
      :root {
        --primary-color: #3498db;
        --secondary-color: #2c3e50;
        --bg-color: #f4f7f6;
        --sidebar-width: 250px;
        --border-color: #ddd;
      }
      body {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        background-color: var(--bg-color);
        margin: 0;
        display: flex;
        height: 100vh;
        overflow: hidden;
      }
      /* Sidebar Styles */
      .sidebar {
        width: var(--sidebar-width);
        background-color: var(--secondary-color);
        color: white;
        display: flex;
        flex-direction: column;
        padding: 20px 0;
      }
      .sidebar h2 {
        padding: 0 20px;
        font-size: 1.2rem;
        margin-bottom: 20px;
        color: #ecf0f1;
      }
      .topic-list {
        list-style: none;
        padding: 0;
        margin: 0;
        flex-grow: 1;
        overflow-y: auto;
      }
      .topic-item {
        padding: 12px 20px;
        cursor: pointer;
        transition: background 0.3s;
        border-bottom: 1px solid #34495e;
      }
      .topic-item:hover, .topic-item.active {
        background-color: var(--primary-color);
      }

      /* Main Content Styles */
      .main-content {
        flex-grow: 1;
        display: flex;
        flex-direction: column;
        padding: 20px;
        overflow-y: auto;
      }
      .header-actions {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
      }
      .view-toggle {
        background: #fff;
        padding: 5px;
        border-radius: 20px;
        display: flex;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      }
      .toggle-btn {
        padding: 8px 20px;
        border-radius: 15px;
        cursor: pointer;
        transition: 0.3s;
        border: none;
        background: none;
        font-weight: bold;
      }
      .toggle-btn.active {
        background: var(--primary-color);
        color: white;
      }

      /* Diagram View Styles */
      .diagram-container {
        display: flex;
        gap: 20px;
        align-items: stretch;
      }
      .diagram-column {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 15px;
      }
      .column-header {
        text-align: center;
        font-weight: bold;
        color: var(--secondary-color);
        background: #e0e0e0;
        padding: 10px;
        border-radius: 5px;
        margin-bottom: 10px;
      }
      .diagram-node {
        background: white;
        padding: 15px;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        border-left: 5px solid var(--primary-color);
        font-size: 0.9rem;
        position: relative;
      }
      /* Simplified connectors with CSS */
      .diagram-node::after {
        content: '';
        position: absolute;
        right: -10px;
        top: 50%;
        width: 10px;
        height: 2px;
        background: var(--border-color);
      }
      .diagram-column:last-child .diagram-node::after { display: none; }

      /* Table View Styles */
      .table-container {
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      }
      table {
        width: 100%;
        border-collapse: collapse;
      }
      th, td {
        padding: 12px;
        border: 1px solid var(--border-color);
        text-align: left;
      }
      th { background: #f8f9fa; }
      [contenteditable="true"]:focus {
        outline: 2px solid var(--primary-color);
        background: #fff;
      }
      .btn {
        padding: 10px 20px;
        border-radius: 5px;
        cursor: pointer;
        font-weight: bold;
        border: none;
        transition: 0.3s;
      }
      .btn-primary { background: var(--primary-color); color: white; }
      .btn-success { background: #27ae60; color: white; }
      .actions-footer {
        margin-top: 20px;
        display: flex;
        gap: 10px;
      }

      #loading {
        position: fixed;
        top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(255,255,255,0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div id="loading">Loading...</div>

    <div class="sidebar">
      <h2>Driver Diagrams</h2>
      <ul id="topic-list" class="topic-list"></ul>
    </div>

    <div class="main-content">
      <div class="header-actions">
        <h1 id="current-topic-name">Select a Topic</h1>
        <div id="view-controls" class="view-toggle" style="display: none;">
          <button class="toggle-btn active" onclick="switchView('diagram')">Diagram</button>
          <button class="toggle-btn" onclick="switchView('table')">Table</button>
        </div>
      </div>

      <div id="diagram-view" class="diagram-container"></div>

      <div id="table-view" class="table-container" style="display: none;">
        <table id="edit-table">
          <thead>
            <tr>
              <th>Aim</th>
              <th>Primary Driver</th>
              <th>Secondary Driver</th>
              <th>Change Idea</th>
            </tr>
          </thead>
          <tbody id="table-body"></tbody>
        </table>
        <div class="actions-footer">
          <button class="btn btn-primary" onclick="addRow()">Add Row</button>
          <button class="btn btn-success" onclick="saveChanges()">Save Changes</button>
        </div>
      </div>
    </div>

    <script>
      let allData = [];
      let currentTopic = '';
      let currentView = 'diagram';

      document.addEventListener('DOMContentLoaded', () => {
        loadInitialData();
      });

      function loadInitialData() {
        showLoading(true);
        google.script.run
          .withSuccessHandler(data => {
            allData = data;
            renderTopics();
            showLoading(false);
          })
          .withFailureHandler(handleError)
          .getSheetData();
      }

      function renderTopics() {
        const topics = [...new Set(allData.map(d => d.Topic).filter(Boolean))];
        const list = document.getElementById('topic-list');
        list.innerHTML = '';
        topics.forEach(topic => {
          const li = document.createElement('li');
          li.className = 'topic-item';
          li.innerText = topic;
          li.onclick = () => selectTopic(topic);
          list.appendChild(li);
        });
      }

      function selectTopic(topic) {
        currentTopic = topic;
        document.getElementById('current-topic-name').innerText = topic;
        document.getElementById('view-controls').style.display = 'flex';
        
        // Update active class in sidebar
        document.querySelectorAll('.topic-item').forEach(li => {
          li.classList.toggle('active', li.innerText === topic);
        });

        renderCurrentView();
      }

      function switchView(view) {
        currentView = view;
        document.querySelectorAll('.toggle-btn').forEach(btn => {
          btn.classList.toggle('active', btn.innerText.toLowerCase() === view);
        });
        renderCurrentView();
      }

      function renderCurrentView() {
        const topicData = allData.filter(d => d.Topic === currentTopic);
        if (currentView === 'diagram') {
          renderDiagram(topicData);
        } else {
          renderTable(topicData);
        }
      }

      function renderDiagram(data) {
        document.getElementById('diagram-view').style.display = 'flex';
        document.getElementById('table-view').style.display = 'none';
        
        const container = document.getElementById('diagram-view');
        container.innerHTML = '';

        if (data.length === 0) return;

        // Group data for hierarchical view
        const aim = data[0].Aim;
        const primaryDrivers = [...new Set(data.map(d => d['Primary Driver']).filter(Boolean))];
        
        // Build columns
        const cols = [
          { name: 'Aim', items: [aim] },
          { name: 'Primary Drivers', items: primaryDrivers },
          { name: 'Secondary Drivers', items: [...new Set(data.map(d => d['Secondary Driver']).filter(Boolean))] },
          { name: 'Change Ideas', items: [...new Set(data.map(d => d['Change Idea']).filter(Boolean))] }
        ];

        cols.forEach(col => {
          const div = document.createElement('div');
          div.className = 'diagram-column';
          div.innerHTML = `<div class="column-header">${col.name}</div>`;
          col.items.forEach(item => {
            const node = document.createElement('div');
            node.className = 'diagram-node';
            node.innerText = item;
            div.appendChild(node);
          });
          container.appendChild(div);
        });
      }

      function renderTable(data) {
        document.getElementById('diagram-view').style.display = 'none';
        document.getElementById('table-view').style.display = 'block';

        const tbody = document.getElementById('table-body');
        tbody.innerHTML = '';

        data.forEach(row => {
          const tr = document.createElement('tr');
          tr.dataset.rowIndex = row.rowIndex;
          ['Aim', 'Primary Driver', 'Secondary Driver', 'Change Idea'].forEach(key => {
            const td = document.createElement('td');
            td.contentEditable = "true";
            td.innerText = row[key] || '';
            tr.appendChild(td);
          });
          tbody.appendChild(tr);
        });
      }

      function addRow() {
        const tbody = document.getElementById('table-body');
        const tr = document.createElement('tr');
        // No rowIndex for new rows
        ['Aim', 'Primary Driver', 'Secondary Driver', 'Change Idea'].forEach(key => {
          const td = document.createElement('td');
          td.contentEditable = "true";
          td.innerText = (key === 'Aim' && tbody.rows.length > 0) ? tbody.rows[0].cells[0].innerText : '';
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      }

      function saveChanges() {
        const rows = document.querySelectorAll('#table-body tr');
        const updatedRows = [];
        
        rows.forEach(tr => {
          const rowData = {
            Topic: currentTopic,
            Aim: tr.cells[0].innerText,
            'Primary Driver': tr.cells[1].innerText,
            'Secondary Driver': tr.cells[2].innerText,
            'Change Idea': tr.cells[3].innerText
          };
          if (tr.dataset.rowIndex) {
            rowData.rowIndex = parseInt(tr.dataset.rowIndex);
          }
          updatedRows.push(rowData);
        });

        showLoading(true);
        google.script.run
          .withSuccessHandler(result => {
            if (result.success) {
              alert('Changes saved successfully!');
              loadInitialData(); // Refresh all data
            } else {
              alert('Error: ' + result.error);
              showLoading(false);
            }
          })
          .withFailureHandler(handleError)
          .saveSheetData(updatedRows);
      }

      function showLoading(show) {
        document.getElementById('loading').style.display = show ? 'flex' : 'none';
      }

      function handleError(error) {
        alert('An error occurred: ' + error.message);
        showLoading(false);
      }
    </script>
  </body>
</html>
```
