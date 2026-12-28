export interface KpiMetric {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  sublabel: string;
  accent?: "primary" | "teal" | "amber" | "rose";
}

export const KPI_METRICS: KpiMetric[] = [
  {
    label: "Total Revenue",
    value: 909831,
    prefix: "₹",
    decimals: 0,
    sublabel: "Across 1,000 orders (2025)",
    accent: "primary",
  },
  {
    label: "Total Profit",
    value: 247446,
    prefix: "₹",
    decimals: 0,
    sublabel: "27.2% overall profit margin",
    accent: "teal",
  },
  {
    label: "Delivered Orders",
    value: 646,
    suffix: " / 1,000",
    decimals: 0,
    sublabel: "64.6% fulfillment rate",
    accent: "primary",
  },
  {
    label: "Cancellation Rate",
    value: 18.6,
    suffix: "%",
    decimals: 1,
    sublabel: "186 cancelled · 168 returned",
    accent: "rose",
  },
];

export const TOP_PRODUCTS_DELIVERED = [
  { name: "Running Shoes", sales: 124238 },
  { name: "Bluetooth Headphones", sales: 75849 },
  { name: "Backpack", sales: 74108 },
  { name: "LED Desk Lamp", sales: 43386 },
  { name: "Wireless Mouse", sales: 40043 },
];

export const FEATURE_GROUPS = [
  {
    title: "Lag Features",
    items: ["lag_1", "lag_7", "lag_14"],
    description: "Captures recent daily and weekly demand momentum",
  },
  {
    title: "Rolling Averages",
    items: ["rolling_mean_7", "rolling_mean_14"],
    description: "Smooths short-term order volatility per product",
  },
  {
    title: "Calendar & Encoding",
    items: ["day_of_week", "month", "is_weekend", "OneHot(Product_Name)"],
    description: "Models weekly seasonality across 15 products",
  },
];

export const FORECAST_RUNNING_SHOES = [
  { date: "Dec 31", predicted: 0.05 },
  { date: "Jan 01", predicted: 0.78 },
  { date: "Jan 02", predicted: 0.14 },
  { date: "Jan 03", predicted: 0.25 },
  { date: "Jan 04", predicted: 0.19 },
  { date: "Jan 05", predicted: 0.11 },
  { date: "Jan 06", predicted: 0.24 },
];

export const MODEL_METRICS = {
  mae: "0.3391",
  rmse: "0.5276",
  estimators: 200,
  minSamplesLeaf: 2,
  datasetRows: "5,460",
};

export const DASHBOARD_PAGES = [
  {
    title: "Business Overview",
    subtitle: "KPI metrics, monthly revenue trends & order status breakdown",
    screenshot: "screenshots/business-overview.png",
  },
  {
    title: "Product Analytics",
    subtitle: "Top revenue generators, unit volume & category performance",
    screenshot: "screenshots/product-analytics.png",
  },
  {
    title: "Product Demand Prediction",
    subtitle: "Interactive 7-day forecast powered by Random Forest Regression",
    screenshot: "screenshots/demand-prediction.png",
  },
  {
    title: "Cancellation Analysis",
    subtitle: "Cancellation rates by channel, payment method & city",
    screenshot: "screenshots/cancellation-analysis.png",
  },
];

export const TECH_STACK = [
  "Python",
  "Pandas",
  "Scikit-learn",
  "Random Forest",
  "Streamlit",
];
