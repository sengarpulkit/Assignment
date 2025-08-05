// Google Sheets Configuration
// To connect to your actual Google Sheets data, follow these steps:

export const GOOGLE_SHEETS_CONFIG = {
  // 1. Get your Google Sheets API Key:
  //    - Go to Google Cloud Console (https://console.cloud.google.com/)
  //    - Create a new project or select existing one
  //    - Enable Google Sheets API
  //    - Create credentials (API Key)
  //    - Restrict the API key to Google Sheets API only
  API_KEY: process.env.REACT_APP_GOOGLE_SHEETS_API_KEY || '',

  // 2. Get your Spreadsheet ID:
  //    - Open your Google Sheet
  //    - Copy the ID from the URL: https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/edit
  SPREADSHEET_ID: process.env.REACT_APP_GOOGLE_SHEETS_ID || '',

  // 3. Define the range of your data:
  //    - Format: 'SheetName!StartCell:EndCell'
  //    - Example: 'Sheet1!A1:L1000' (includes headers)
  RANGE: process.env.REACT_APP_GOOGLE_SHEETS_RANGE || 'Sheet1!A:L',

  // 4. Make sure your Google Sheet is publicly readable:
  //    - Click "Share" button
  //    - Change permissions to "Anyone with the link can view"
  //    - Or set up proper authentication for private sheets
};

// Expected column order in your Google Sheet:
export const EXPECTED_COLUMNS = [
  'Request Date',           // Column A
  'Demo Date',             // Column B
  'Demo Month',            // Column C
  'Channel',               // Column D
  'PSS Name',              // Column E
  'Platform',              // Column F
  'Client Name',           // Column G
  'Reseller/Enterprise',   // Column H
  'KAM Name',              // Column I
  'Region',                // Column J
  'Potential Revenue per month', // Column K
  'Expected Deal Closure Month', // Column L
];

// Date format expected in the sheet (adjust as needed)
export const DATE_FORMAT = 'YYYY-MM-DD';

// Currency settings
export const CURRENCY_SETTINGS = {
  locale: 'en-US',
  currency: 'USD',
};