# Sales Dashboard

A professional, modern dashboard for visualizing sales data from Google Sheets. Built with React, TypeScript, and Tailwind CSS.

## Features

### 📊 **Data Visualization**
- **Statistics Cards**: Key metrics including total deals, revenue, and top performers
- **Interactive Charts**: Revenue by channel, region distribution, timeline visualization
- **Professional Data Table**: Sortable, searchable, and paginated deal pipeline

### 🎨 **Modern Design**
- Clean, professional interface optimized for client presentations
- Responsive design that works on desktop, tablet, and mobile
- Smooth animations and hover effects
- Consistent color scheme and typography

### 🔧 **Powerful Features**
- **Real-time Data**: Connects directly to your Google Sheets
- **Advanced Filtering**: Search and filter by any field
- **Data Export**: Export filtered data to CSV
- **Sorting**: Click any column header to sort
- **Pagination**: Handle large datasets efficiently

## Quick Start

### 1. Installation

```bash
cd client-dashboard
npm install
```

### 2. Google Sheets Setup

#### Option A: Use Demo Data (Immediate)
The dashboard comes with sample data and works immediately without any configuration.

#### Option B: Connect Your Google Sheets

1. **Create Google Cloud Project**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing one
   - Enable Google Sheets API

2. **Get API Credentials**
   - Go to "Credentials" → "Create Credentials" → "API Key"
   - Restrict the API key to Google Sheets API only

3. **Prepare Your Google Sheet**
   - Make sure your sheet has these columns in order:
     - Request Date
     - Demo Date  
     - Demo Month
     - Channel
     - PSS Name
     - Platform
     - Client Name
     - Reseller/Enterprise
     - KAM Name
     - Region
     - Potential Revenue per month
     - Expected Deal Closure Month

4. **Configure Environment Variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your values:
   ```
   REACT_APP_GOOGLE_SHEETS_API_KEY=your_api_key_here
   REACT_APP_GOOGLE_SHEETS_ID=your_spreadsheet_id_here
   REACT_APP_GOOGLE_SHEETS_RANGE=Sheet1!A:L
   ```

5. **Make Sheet Accessible**
   - Open your Google Sheet
   - Click "Share" → Change to "Anyone with the link can view"

### 3. Run the Dashboard

```bash
npm start
```

The dashboard will open at `http://localhost:3000`

## Deployment

### Option 1: Netlify (Recommended for Client Sharing)

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Drag and drop the `build` folder
   - Or connect your GitHub repository for automatic deployments

3. **Set Environment Variables**
   - In Netlify dashboard: Site Settings → Environment Variables
   - Add your Google Sheets API key and spreadsheet ID

### Option 2: Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Set Environment Variables**
   ```bash
   vercel env add REACT_APP_GOOGLE_SHEETS_API_KEY
   vercel env add REACT_APP_GOOGLE_SHEETS_ID
   ```

### Option 3: Traditional Web Hosting

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Upload the `build` folder** to your web hosting service

## Data Format

Your Google Sheet should have columns in this exact order:

| Column | Field Name | Data Type | Example |
|--------|------------|-----------|---------|
| A | Request Date | Date | 2024-01-15 |
| B | Demo Date | Date | 2024-01-20 |
| C | Demo Month | Text | January 2024 |
| D | Channel | Text | Direct Sales |
| E | PSS Name | Text | John Smith |
| F | Platform | Text | Enterprise Cloud |
| G | Client Name | Text | Acme Corporation |
| H | Reseller/Enterprise | Text | Enterprise |
| I | KAM Name | Text | Sarah Johnson |
| J | Region | Text | North America |
| K | Potential Revenue per month | Number | 25000 |
| L | Expected Deal Closure Month | Text | March 2024 |

## Customization

### Colors and Branding
Edit `tailwind.config.js` to customize colors:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your brand colors here
      }
    }
  }
}
```

### Add New Charts
Add new visualizations in `src/components/Charts.tsx`

### Modify Data Fields
Update the data structure in `src/types/index.ts` and corresponding components

## Troubleshooting

### Common Issues

1. **"Failed to fetch data" Error**
   - Check your API key is correct
   - Ensure Google Sheets API is enabled
   - Verify spreadsheet ID is correct
   - Make sure sheet is publicly accessible

2. **Charts Not Displaying**
   - Check browser console for errors
   - Ensure data format matches expected structure
   - Verify numeric fields contain valid numbers

3. **Styling Issues**
   - Clear browser cache
   - Check if Tailwind CSS is loading properly
   - Verify all dependencies are installed

### Support

For technical support or customization requests, check the console for detailed error messages and ensure all environment variables are properly configured.

## Technology Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Responsive chart library
- **Lucide React** - Beautiful icon library
- **Google Sheets API** - Real-time data integration

## License

This project is created for professional dashboard presentations and client sharing.
