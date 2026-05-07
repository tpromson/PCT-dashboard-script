# PCT Dashboard (Google Apps Script)

This project is a web application dashboard built with Google Apps Script for monitoring Patient Care Team (PCT) metrics in a healthcare accreditation context.

## Setup Instructions

1.  **Create a Google Apps Script Project:**
    - Go to [script.google.com](https://script.google.com).
    - Create a new project.
2.  **Copy the Code:**
    - Copy the contents of `src/Code.gs` into the script editor.
    - Create a new HTML file named `Index.html` in the script editor and copy the contents of `src/Index.html` into it.
    - (Optional) If you use `clasp`, you can push the `src/` directory directly.
3.  **Configure Data Source:**
    - In `Code.gs`, replace `YOUR_SPREADSHEET_ID` with the ID of your Google Sheet.
    - Ensure the `sheetName` matches your sheet's name (default is `Sheet1`).
4.  **Deploy:**
    - Click **Deploy** > **New deployment**.
    - Select **Web app**.
    - Set "Execute as" to "Me" and "Who has access" to "Anyone" (or your preference).
    - Authorize the script to access your Google Sheets.

## Driver Diagram Feature

This version includes a **Driver Diagram** hub where you can:
- **View Diagrams:** Visualize your quality improvement projects through a hierarchical layout (Aim -> Primary Drivers -> Secondary Drivers -> Change Ideas).
- **Edit Data:** Switch to the "Table View" to directly edit existing components or add new rows. Changes are saved back to your Google Sheet.
- **Manage Multiple Topics:** Use the sidebar to switch between different project topics.

### Required Google Sheet Structure

Ensure your Google Sheet (default `Sheet1`) has the following headers in the first row:
- `Topic`
- `Aim`
- `Primary Driver`
- `Secondary Driver`
- `Change Idea`

### Setup Instructions
...
