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

## Project Structure
- `src/`: Contains the source code for the Apps Script project.
  - `Code.gs`: Server-side logic.
  - `Index.html`: Dashboard UI.
  - `appsscript.json`: Project manifest.

## Development
This code is versioned using Git. You can push this repository to GitHub to track changes.
