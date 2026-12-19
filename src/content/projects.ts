/**
 * Centralised Excel Projects Data
 * ---------------------------------------------------------------------------
 * Add, edit, or remove featured Excel projects here.
 * All project cards, before/after comparison sliders, detail modals,
 * and external OneDrive links read directly from this array.
 */

export interface ExcelProject {
  id: string;
  title: string;
  category: string;
  overview: string;
  objective: string;
  workPerformed: string[];
  excelToolsUsed: string[];
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  excelUrl: string;
  ctaLabel?: string;
  downloadFilename?: string;
  demoVideo?: string;
}

export const projects: ExcelProject[] = [
  {
    id: 'blinkit',
    title: 'Blinkit Excel Project',
    category: 'Retail Data Spreadsheet',
    overview:
      'Conversion of vertically stacked raw retail order blocks into a clean, column-based Excel table.',
    objective:
      'Transform messy vertical key-value order entries into a structured tabular dataset suitable for filtering, sorting, and review.',
    workPerformed: [
      'Restructured stacked order records into dedicated columns (Order Id, Order Date, Customer, City, Pincode, Product, Category, Quantity, Unit Price, Discount, GST, Net Amount, Payment Mode, Delivery Status).',
      'Standardised date formats and numeric currency fields across the workbook.',
      'Applied structured Excel table formatting and column filters for readability.',
    ],
    excelToolsUsed: [
      'Microsoft Excel',
      'Data Entry',
      'Data Cleaning & Formatting',
      'Structured Tables',
    ],
    beforeImage: '/images/projects/blinkit-before.png',
    afterImage: '/images/projects/blinkit-after.png',
    beforeAlt: 'Blinkit Excel Project raw unformatted spreadsheet before cleaning',
    afterAlt: 'Blinkit Excel Project structured and formatted spreadsheet after cleaning',
    excelUrl:
      'https://1drv.ms/x/c/678c4c2633fa01e9/IQBelFlAaqjvRoRan-LwSH0WARlMYWJbaPDJFwn31Ch8F24?e=lTuOa7',
  },
  {
    id: 'zomato',
    title: 'Zomato Excel Project',
    category: 'Food & Restaurant Data Spreadsheet',
    overview:
      'Cleaning and standardising raw restaurant order records with inconsistent text, mixed units, and missing fields.',
    objective:
      'Produce a consistent, analysis-ready food delivery dataset by resolving formatting discrepancies across columns.',
    workPerformed: [
      'Converted written number words into numeric values in Quantity and Rating columns.',
      'Removed mixed currency prefixes and standardised Item Price and Delivery Fee as clean numbers.',
      'Standardised casing for Payment Method and Order Status and marked missing values consistently as N/A.',
    ],
    excelToolsUsed: [
      'Microsoft Excel',
      'Data Cleaning & Formatting',
      'Text Standardisation',
      'Table Filters',
    ],
    beforeImage: '/images/projects/zomato-before.png',
    afterImage: '/images/projects/zomato-after.png',
    beforeAlt: 'Zomato Excel Project raw restaurant dataset before cleaning',
    afterAlt: 'Zomato Excel Project cleaned and standardised dataset after formatting',
    excelUrl:
      'https://1drv.ms/x/c/678c4c2633fa01e9/IQCAThNBKgSIQ41ma90yJlJtAaIw0phwyTBi69dU24PbY_c?e=qDfYz3',
  },
  {
    id: 'zepto',
    title: 'Zepto Excel Project',
    category: 'Retail & Product Data Spreadsheet',
    overview:
      'Splitting combined retail order strings into structured columns and summarising brand order counts with a Pivot Table.',
    objective:
      'Separate delimited order, product, and payment details into clean fields and create a summary Pivot Table by brand.',
    workPerformed: [
      'Split combined Raw Order Details and Product Info strings into Order ID, Date, Qty. Sold, Product Name, Brand, Price, and Pcs.',
      'Standardised Customer Name casing, Payment Mode, and Status values and calculated Revenue.',
      'Created a Pivot Table summarising Count of Order ID by Brand with Status filtering.',
    ],
    excelToolsUsed: [
      'Microsoft Excel',
      'Data Entry',
      'Data Cleaning & Formatting',
      'Pivot Table Creation',
    ],
    beforeImage: '/images/projects/zepto-before.png',
    afterImage: '/images/projects/zepto-after.png',
    beforeAlt: 'Zepto Excel Project raw combined order strings before cleaning',
    afterAlt: 'Zepto Excel Project structured columns and Pivot Table after processing',
    excelUrl:
      'https://1drv.ms/x/c/678c4c2633fa01e9/IQAnphXzfQFuQKPpqWuIdbCWARoOGyIofb_2pc8WvQOq-b8?e=bFfmdh',
  },
  {
    id: 'biometric-attendance',
    title: 'Biometric Attendance Project',
    category: 'Attendance Data Management',
    overview:
      'Parsing pipe-delimited single-column biometric logs into a structured employee attendance workbook.',
    objective:
      'Convert raw single-column attendance strings into separate employee, time, and attendance status columns.',
    workPerformed: [
      'Split pipe-delimited records into Emp ID, Date, Full Name, Department, Designation, In Time, and Out Time.',
      'Standardised title case for employee names, departments, and designations and formatted time values.',
      'Added a Half Day / Full Day classification column in a filterable Excel table.',
    ],
    excelToolsUsed: [
      'Microsoft Excel',
      'Data Cleaning & Formatting',
      'Text-to-Columns',
      'Structured Tables',
    ],
    beforeImage: '/images/projects/biometric-before.png',
    afterImage: '/images/projects/biometric-after.png',
    beforeAlt: 'Biometric Attendance Project raw single-column log before parsing',
    afterAlt: 'Biometric Attendance Project structured attendance table after processing',
    excelUrl:
      'https://1drv.ms/x/c/678c4c2633fa01e9/IQBrB_Szjs3yQ5hq2WuEl9ISAWNehwtuIaUI670Vmwj1_is?e=KMtwTY',
  },
  {
    id: 'aurelia-web-dashboard',
    title: 'Web Dashboard',
    category: 'Interactive Web BI Dashboard (HTML)',
    overview:
      'Standalone offline HTML business intelligence dashboard built from 1,287 retail order records with dynamic KPIs, multi-filtering, and drill-through views.',
    objective:
      'Transform a 14-column retail order dataset into an interactive browser-based executive dashboard with live KPIs, trend analysis, and client-side data management.',
    workPerformed: [
      'Built 6 dynamic KPI cards (Net Revenue, Gross Profit, Profit Margin %, Total Orders, Avg Order Value, Effective Discount) with sparklines and period comparisons.',
      'Implemented interactive charts including Monthly Net Revenue & 3-Month Moving Average, Waterfall Bridge, City Benchmark, Payment Donut, Discount Elasticity, and Portfolio Treemap.',
      'Added sticky multi-select filters, date range presets, cross-filtering, transaction explorer with CSV export, and validated CSV/XLSX/XLSM data replacement.',
    ],
    excelToolsUsed: [
      'HTML5 / CSS3',
      'JavaScript Canvas Charts',
      'Interactive Cross-Filtering',
      'CSV / XLSX Data Validation',
    ],
    beforeImage: '/images/projects/dashboard-raw-before.png',
    afterImage: '/images/projects/web-dashboard-after.png',
    beforeAlt: 'Raw 14-column retail order spreadsheet before building the web dashboard',
    afterAlt: 'Web Dashboard interactive browser-based BI dashboard',
    excelUrl: '/demos/aurelia-commerce-dashboard.html',
    ctaLabel: 'Open Live Web Dashboard ↗',
    demoVideo: '/demos/web-dashboard-overview.mp4',
  },
  {
    id: 'aurelia-excel-dashboard',
    title: 'Excel Dashboard (.xlsm)',
    category: 'Macro-Enabled Excel BI Workbook',
    overview:
      'Macro-enabled Microsoft Excel (.xlsm) executive dashboard built on the same 1,287-order dataset with dynamic slicers, timeline, and Pivot Charts.',
    objective:
      'Deliver a native Desktop Excel (.xlsm) BI workbook with automated refresh, interactive slicers, formula-driven executive briefing, and clean separation of Raw_Data from Dashboard sheets.',
    workPerformed: [
      'Structured the workbook across 5 dedicated sheets (Dashboard, Raw_Data, Calculations, Lookup_Lists, Drill_Through) backed by a dynamic Excel Table.',
      'Built live KPI cards, formula-driven Executive Business Briefing, Order Period Timeline, and synchronized Region, Category, Sales Rep, and Payment Method slicers.',
      'Created Monthly Net Revenue & Gross Profit Trend and Gross List Value to Gross Profit Waterfall Bridge charts with Reset Filters, Refresh, and Export Filtered CSV macros.',
    ],
    excelToolsUsed: [
      'Microsoft Excel (.xlsm)',
      'VBA Macros',
      'Pivot Tables & Slicers',
      'Timeline & Waterfall Charts',
    ],
    beforeImage: '/images/projects/dashboard-raw-before.png',
    afterImage: '/images/projects/excel-dashboard-after.png',
    beforeAlt: 'Raw 14-column retail order spreadsheet before building the Excel dashboard',
    afterAlt: 'Excel Dashboard (.xlsm) macro-enabled Excel workbook',
    excelUrl: '/demos/aurelia-commerce-dashboard.xlsm',
    ctaLabel: 'Download Excel Dashboard (.xlsm) ↗',
    downloadFilename: 'Aurelia_Commerce_Dashboard.xlsm',
    demoVideo: '/demos/excel-dashboard-overview.mp4',
  },
];
