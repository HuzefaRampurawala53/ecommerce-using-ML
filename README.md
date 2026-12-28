# E-Commerce Intelligence: Sales Analytics & Demand Forecasting

An end-to-end data cleaning, exploratory data analysis (EDA), machine learning, and interactive **Streamlit** dashboard project built on an e-commerce sales dataset (`1,000` orders across `15` products).

**Live App:** https://huzefarampurawala53-ecommerce-using-ml-app-2jtngz.streamlit.app/

![E-Commerce Intelligence Demo](assets/ecommerce-showcase.gif)

---

## Project Structure

```text
ecommerce/
├── assets/
│   ├── ecommerce-showcase.gif        # Animated portfolio demo for README
│   └── thumbnail.png                 # Preview thumbnail
├── data/
│   ├── ecommerce_sales_dataset.csv   # Raw e-commerce order dataset
│   └── cleaned_ecommerce.csv         # Cleaned dataset with derived Cancelled flag
├── my-video/                         # Remotion (React + TypeScript) 45s showcase video project
├── main.py                           # Data cleaning & Exploratory Data Analysis (EDA)
├── product_demand.py                 # Daily demand feature engineering & RandomForestRegressor training
├── ml.py                             # Order cancellation classification experiment (LogisticRegression)
├── demand_model.pkl                  # Trained scikit-learn demand forecasting pipeline
├── app.py                            # Interactive Streamlit dashboard
└── README.md
```

---

## Dataset Overview

- **Source files:** `data/ecommerce_sales_dataset.csv` (raw) → `data/cleaned_ecommerce.csv` (cleaned)
- **Records:** `1,000` orders (`646` Delivered, `186` Cancelled, `168` Returned)
- **Date range:** `2025-01-01` to `2025-12-30`
- **Columns:**
  - **Identifiers & Dates:** `Order_ID`, `Order_Date`, `Product_ID`
  - **Product & Order Attributes:** `Product_Name`, `Category`, `City`, `Sales_Channel`, `Payment_Method`
  - **Financials & Status:** `Quantity`, `Unit_Price_INR`, `Discount_Percent`, `Sales_INR`, `Order_Status`, `Cost_INR`, `Profit_INR`, `Cancelled` (`1` if Cancelled, `0` otherwise)

---

## Components

### 1. Data Cleaning & EDA ([`main.py`](main.py))
- Fills missing values (`Discount_Percent` with median, `City` with `"Unknown"`, `Payment_Method` with mode) and parses `Order_Date` as `datetime`.
- Computes core business KPIs:
  - **Total Revenue:** `909,830.90 INR`
  - **Total Profit:** `247,446.17 INR` (`27.2%` profit margin)
  - **Total Orders:** `1,000` | **Total Units Sold:** `1,416`
  - **Average Order Value:** `909.83 INR`
  - **Cancellation Rate:** `18.6%` | **Return Rate:** `16.8%`
- Analyzes top/bottom products by quantity and revenue, category revenue, monthly sales trends, and order status distribution.

### 2. Product Demand Forecasting ([`product_demand.py`](product_demand.py))
- Filters to `Delivered` orders and builds a complete daily `(Order_Date, Product_Name)` grid (`5,460` rows across `15` products, filling zero-sale days with `0`).
- Engineers time-series features per product:
  - `lag_1`, `lag_7`, `lag_14` (previous 1-, 7-, and 14-day demand)
  - `rolling_mean_7`, `rolling_mean_14` (7- and 14-day rolling averages)
  - `day_of_week`, `month`, `is_weekend`
- Uses a chronological 80/20 train/test split and trains a `scikit-learn` `Pipeline` (`OneHotEncoder` for `Product_Name` + `RandomForestRegressor` with `n_estimators=200`, `min_samples_leaf=2`).
- **Evaluation:** `MAE = 0.339`, `RMSE = 0.528`.
- Exports the trained pipeline to `demand_model.pkl`.

### 3. Cancellation Prediction Experiment ([`ml.py`](ml.py))
- Evaluates a `LogisticRegression` pipeline (`SimpleImputer`, `StandardScaler`, `OneHotEncoder`, `class_weight="balanced"`) with an 80/20 stratified split to predict `Cancelled`.
- Compares against a `DummyClassifier(strategy="most_frequent")` baseline (`Accuracy: 0.815`, `LogisticRegression Accuracy: 0.51`, `ROC-AUC: 0.455`), demonstrating that order status in this dataset has near-zero correlation with non-leaking order attributes.

### 4. Interactive Dashboard ([`app.py`](app.py))
A multi-page **Streamlit** + **Plotly** application (`E-Commerce Intelligence`) with sidebar navigation across four views:
1. **Business Overview** — KPI summary, revenue trends, and high-level performance charts.
2. **Product Analytics** — Product-level revenue, quantity, and category breakdowns.
3. **Product Demand Prediction** — Interactive multi-day demand forecasting powered by `demand_model.pkl`.
4. **Cancellation Analysis** — Cancellation rates and order status breakdowns across dimensions.

---

## Setup & Installation

Requires **Python 3.10+** (developed with Python 3.12). Install the required packages:

```powershell
pip install pandas numpy scikit-learn joblib matplotlib plotly streamlit
```

---

## How to Run

1. **(Optional) Run EDA script:**
   ```powershell
   python main.py
   ```

2. **(Optional) Retrain the demand forecasting model (`demand_model.pkl`):**
   ```powershell
   python product_demand.py
   ```

3. **(Optional) Run the cancellation classification experiment:**
   ```powershell
   python ml.py
   ```

4. **Launch the Streamlit dashboard:**
   ```powershell
   python -m streamlit run app.py
   ```
   Then open the local URL shown in the terminal (typically `http://localhost:8501`).
