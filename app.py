
import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import joblib

from pathlib import Path

# -----------------------------------------
# 1. PAGE CONFIGURATION
# -----------------------------------------

st.set_page_config(
    page_title="E-Commerce Intelligence",
    page_icon="📊",
    layout="wide"
)

st.title("📊 E-Commerce Intelligence")
st.caption("Business Analytics & Product Demand Forecasting")

# -----------------------------------------
# 2. LOAD DATA AND MODEL
# -----------------------------------------

BASE_DIR = Path(__file__).resolve().parent

DATA_PATH = BASE_DIR / "data" / "cleaned_ecommerce.csv"
MODEL_PATH = BASE_DIR / "demand_model.pkl"


@st.cache_data
def load_data():
    data = pd.read_csv(DATA_PATH)
    data["Order_Date"] = pd.to_datetime(data["Order_Date"])
    return data


@st.cache_resource
def load_model():
    return joblib.load(MODEL_PATH)


df = load_data()
model = load_model()

# -----------------------------------------
# 3. PREPARE DELIVERED SALES
# -----------------------------------------

delivered = df[
    df["Order_Status"] == "Delivered"
].copy()

# -----------------------------------------
# 4. CREATE DEMAND FORECASTING FUNCTION
# -----------------------------------------

def forecast_product(product_name, days=7):

    # Get the selected product's delivered sales
    product_data = delivered[
        delivered["Product_Name"] == product_name
    ]

    if product_data.empty:
        return pd.DataFrame()

    # Aggregate quantity by date
    history = (
        product_data.groupby("Order_Date")["Quantity"]
        .sum()
        .sort_index()
    )

    # Create continuous daily history
    date_range = pd.date_range(
        start=delivered["Order_Date"].min(),
        end=delivered["Order_Date"].max(),
        freq="D"
    )

    history = history.reindex(
        date_range,
        fill_value=0
    )

    # Keep historical quantities in a list
    values = history.astype(float).tolist()

    last_date = history.index[-1]

    forecasts = []

    for step in range(days):

        forecast_date = last_date + pd.Timedelta(days=step + 1)

        # Build features using previous observations only
        features = pd.DataFrame([{
            "Product_Name": product_name,
            "lag_1": values[-1],
            "lag_7": values[-7],
            "lag_14": values[-14],
            "rolling_mean_7": np.mean(values[-7:]),
            "rolling_mean_14": np.mean(values[-14:]),
            "day_of_week": forecast_date.dayofweek,
            "month": forecast_date.month,
            "is_weekend": int(forecast_date.dayofweek in [5, 6])
        }])

        # Predict demand
        prediction = model.predict(features)[0]

        # Demand cannot be negative
        prediction = max(0, float(prediction))

        forecasts.append({
            "Date": forecast_date,
            "Predicted_Quantity": prediction
        })

        # Add prediction to history for the next forecast
        values.append(prediction)

    return pd.DataFrame(forecasts)


# -----------------------------------------
# 5. SIDEBAR NAVIGATION
# -----------------------------------------

st.sidebar.title("Navigation")

page = st.sidebar.radio(
    "Select Module",
    [
        "Business Overview",
        "Product Analytics",
        "Demand Prediction",
        "Cancellation Analysis"
    ]
)

# -----------------------------------------
# 6. BUSINESS OVERVIEW
# -----------------------------------------

if page == "Business Overview":

    st.header("Business Overview")

    total_orders = len(df)
    total_revenue = delivered["Sales_INR"].sum()
    total_profit = delivered["Profit_INR"].sum()
    total_units = delivered["Quantity"].sum()

    cancellation_rate = (
        (df["Order_Status"] == "Cancelled").mean() * 100
    )

    col1, col2, col3, col4 = st.columns(4)

    col1.metric("Total Orders", f"{total_orders:,}")
    col2.metric("Delivered Revenue", f"₹{total_revenue:,.2f}")
    col3.metric("Delivered Profit", f"₹{total_profit:,.2f}")
    col4.metric("Cancellation Rate", f"{cancellation_rate:.1f}%")

    st.divider()

    col1, col2 = st.columns(2)

    with col1:
        st.subheader("Monthly Revenue")

        monthly = (
            delivered
            .set_index("Order_Date")
            .resample("ME")["Sales_INR"]
            .sum()
            .reset_index()
        )

        fig = px.line(
            monthly,
            x="Order_Date",
            y="Sales_INR",
            markers=True,
            title="Revenue Trend"
        )

        st.plotly_chart(fig, use_container_width=True)

    with col2:
        st.subheader("Order Status")

        status_counts = (
            df["Order_Status"]
            .value_counts()
            .rename_axis("Status")
            .reset_index(name="Orders")
        )

        fig = px.pie(
            status_counts,
            names="Status",
            values="Orders",
            hole=0.4
        )

        st.plotly_chart(fig, use_container_width=True)

    st.subheader("Recent Orders")
    st.dataframe(
        df.sort_values("Order_Date", ascending=False).head(10),
        use_container_width=True
    )


# -----------------------------------------
# 7. PRODUCT ANALYTICS
# -----------------------------------------


elif page == "Product Analytics":

    st.header("Product Analytics")

    product_sales = (
        delivered.groupby("Product_Name")["Quantity"]
        .sum()
        .sort_values(ascending=False)
        .reset_index()
    )

    # Chart and explanation side by side
    col1, col2 = st.columns([1.6, 1])

    with col1:
        st.subheader("Units Sold by Product")

        fig = px.bar(
            product_sales,
            x="Product_Name",
            y="Quantity",
            color="Quantity",
            title="Product Sales Performance"
        )

        st.plotly_chart(fig, use_container_width=True)

    with col2:
        st.subheader("Business Insights")

        top_product = product_sales.iloc[0]
        lowest_product = product_sales.iloc[-1]

        total_units = product_sales["Quantity"].sum()

        top_share = (
            top_product["Quantity"] / total_units * 100
        )

        st.markdown("### 📌 Key Findings")

        st.write(
            f"**Best-selling product:** "
            f"{top_product['Product_Name']} "
            f"with {top_product['Quantity']} units sold."
        )

        st.write(
            f"**Lowest-selling product:** "
            f"{lowest_product['Product_Name']} "
            f"with {lowest_product['Quantity']} units sold."
        )

        st.write(
            f"**Sales contribution:** "
            f"{top_product['Product_Name']} "
            f"accounts for {top_share:.1f}% "
            f"of the units sold."
        )

        st.info(
            "Business suggestion: Review stock allocation "
            "and purchasing decisions based on product demand."
        )

    st.divider()

    # Category analysis
    st.subheader("Category Performance")

    category_sales = (
        delivered.groupby("Category")["Sales_INR"]
        .sum()
        .sort_values(ascending=False)
        .reset_index()
    )

    col1, col2 = st.columns([1.6, 1])

    with col1:
        fig = px.pie(
            category_sales,
            names="Category",
            values="Sales_INR",
            hole=0.4,
            title="Revenue by Category"
        )

        st.plotly_chart(fig, use_container_width=True)

    with col2:
        best_category = category_sales.iloc[0]

        st.subheader("Category Insights")

        st.write(
            f"**Top revenue category:** "
            f"{best_category['Category']}."
        )

        st.write(
            f"**Revenue generated:** "
            f"₹{best_category['Sales_INR']:,.2f}."
        )

        st.info(
            "Business suggestion: Investigate the products "
            "driving revenue within this category."
        )



# -----------------------------------------
# 8. PRODUCT DEMAND PREDICTION
# -----------------------------------------

elif page == "Demand Prediction":

    st.header("Product Demand Forecasting")

    st.write(
        "Predict product demand for the next seven days "
        "using historical sales patterns."
    )

    products = sorted(delivered["Product_Name"].unique())

    selected_product = st.selectbox(
        "Select Product",
        products
    )

    forecast_days = st.slider(
        "Forecast period (days)",
        min_value=1,
        max_value=7,
        value=7
    )

    if st.button("Generate Forecast", type="primary"):

        forecast = forecast_product(
            selected_product,
            forecast_days
        )

        if forecast.empty:
            st.warning("No historical sales found for this product.")

        else:
            st.subheader(f"Forecast: {selected_product}")

            total_predicted = forecast["Predicted_Quantity"].sum()

            col1, col2 = st.columns(2)

            col1.metric(
                "Predicted Total Demand",
                f"{total_predicted:.2f} units"
            )

            col2.metric(
                "Average Daily Demand",
                f"{forecast['Predicted_Quantity'].mean():.2f} units"
            )

            fig = px.line(
                forecast,
                x="Date",
                y="Predicted_Quantity",
                markers=True,
                title="Predicted Daily Product Demand"
            )

            fig.update_layout(
                xaxis_title="Date",
                yaxis_title="Predicted Units"
            )

            st.plotly_chart(fig, use_container_width=True)

            st.subheader("Forecast Details")

            display_forecast = forecast.copy()
            display_forecast["Predicted_Quantity"] = (
                display_forecast["Predicted_Quantity"].round(2)
            )

            st.dataframe(
                display_forecast,
                use_container_width=True
            )

            csv = forecast.to_csv(index=False).encode("utf-8")

            st.download_button(
                "Download Forecast CSV",
                data=csv,
                file_name=f"{selected_product}_forecast.csv",
                mime="text/csv"
            )


# -----------------------------------------
# 9. CANCELLATION ANALYSIS
# -----------------------------------------

elif page == "Cancellation Analysis":

    st.header("Cancellation Analysis")

    status_counts = (
        df["Order_Status"]
        .value_counts()
        .rename_axis("Status")
        .reset_index(name="Orders")
    )

    col1, col2 = st.columns(2)

    with col1:
        fig = px.pie(
            status_counts,
            names="Status",
            values="Orders",
            title="Order Status Distribution"
        )

        st.plotly_chart(fig, use_container_width=True)

    with col2:
        cancellation_by_category = (
            df.assign(
                Cancelled=(df["Order_Status"] == "Cancelled").astype(int)
            )
            .groupby("Category")["Cancelled"]
            .mean()
            .mul(100)
            .reset_index(name="Cancellation Rate")
        )

        fig = px.bar(
            cancellation_by_category,
            x="Category",
            y="Cancellation Rate",
            title="Cancellation Rate by Category"
        )

        st.plotly_chart(fig, use_container_width=True)

    st.subheader("Cancellation Statistics")

    cancelled_orders = (
        df["Order_Status"] == "Cancelled"
    ).sum()

    st.metric("Cancelled Orders", f"{cancelled_orders:,}")

    st.dataframe(status_counts, use_container_width=True)
