/**
 * Centralised Services Data
 * ---------------------------------------------------------------------------
 * Add, edit, or reorder active services here.
 * Both the Services section cards and the Contact Form service dropdown
 * automatically stay in sync with this array.
 */

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  /** Material Symbols Outlined icon name */
  icon: string;
}

export const services: ServiceItem[] = [
  {
    id: 'data-entry',
    title: 'Data Entry',
    description:
      'Accurate manual entry and structured digitisation of business records, orders, product lists, and logs into clean Excel sheets.',
    icon: 'edit_document',
  },
  {
    id: 'data-cleaning-formatting',
    title: 'Data Cleaning & Formatting',
    description:
      'Splitting combined text, standardising dates, currencies, and casing, handling missing values, and formatting sheets into filterable tables.',
    icon: 'cleaning_services',
  },
  {
    id: 'pivot-table-creation',
    title: 'Pivot Table Creation',
    description:
      'Building clear Pivot Tables with grouped categories, filters, and summary counts so large datasets can be reviewed at a glance.',
    icon: 'pivot_table_chart',
  },
  {
    id: 'dashboard-creation',
    title: 'Dashboard Creation',
    description:
      'Interactive business intelligence dashboards in macro-enabled Excel (.xlsm) and standalone HTML with dynamic KPIs, slicers, and charts.',
    icon: 'dashboard',
  },
];
