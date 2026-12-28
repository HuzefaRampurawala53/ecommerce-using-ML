import joblib
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder


df = pd.read_csv(r"C:\Users\ADMIN\Desktop\ecommerce\data\cleaned_ecommerce.csv")
df["Order_Date"] = pd.to_datetime(df["Order_Date"])
sales = df[df["Order_Status"] == "Delivered"].copy()

print("First Date: ",sales["Order_Date"].min())
print("Last Date: ",sales["Order_Date"].max())

print("Total Delivered Orders", len(sales))

daily_demand = (
    sales
    .groupby(["Order_Date","Product_Name"])["Quantity"]
    .sum()
    .reset_index()
)

daily_demand = daily_demand.sort_values(["Product_Name","Order_Date"])

print(daily_demand["Product_Name"].unique())

# Create a complete daily date range
all_dates = pd.date_range(
    start=sales["Order_Date"].min(),
    end=sales["Order_Date"].max(),
    freq="D"
)

# Get all unique products
all_products = sales["Product_Name"].unique()

# Create every possible date-product combination
complete_index = pd.MultiIndex.from_product(
    [all_dates, all_products],
    names=["Order_Date", "Product_Name"]
)

# Reindex our demand dataset
daily_demand = (
    daily_demand
    .set_index(["Order_Date", "Product_Name"])
    .reindex(complete_index, fill_value=0)
    .reset_index()
)

print(daily_demand.head(15))
print("\nDataset shape:", daily_demand.shape)

daily_demand = daily_demand.sort_values(
    ["Product_Name", "Order_Date"]
).reset_index(drop=True)

# Previous day demand
daily_demand["lag_1"] = (
    daily_demand.groupby("Product_Name")["Quantity"].shift(1)
)

# Demand 7 days ago
daily_demand["lag_7"] = (
    daily_demand.groupby("Product_Name")["Quantity"].shift(7)
)

# Demand 14 days ago
daily_demand["lag_14"] = (
    daily_demand.groupby("Product_Name")["Quantity"].shift(14)
)

# Average demand over previous 7 days
daily_demand["rolling_mean_7"] = (
    daily_demand.groupby("Product_Name")["Quantity"]
    .transform(lambda x: x.shift(1).rolling(7).mean())
)

# Average demand over previous 14 days
daily_demand["rolling_mean_14"] = (
    daily_demand.groupby("Product_Name")["Quantity"]
    .transform(lambda x: x.shift(1).rolling(14).mean())
)

daily_demand["day_of_week"] = (
    daily_demand["Order_Date"].dt.dayofweek
)

daily_demand["month"] = (
    daily_demand["Order_Date"].dt.month
)

daily_demand["is_weekend"] = (
    daily_demand["day_of_week"].isin([5, 6]).astype(int)
)


#Training the Data

features = [
    "Product_Name",
    "lag_1",
    "lag_7",
    "lag_14",
    "rolling_mean_7",
    "rolling_mean_14",
    "day_of_week",
    "month",
    "is_weekend"
]

model_df = daily_demand.dropna().reset_index(drop=True)

X = model_df[features]
y = model_df["Quantity"]

split_date = model_df["Order_Date"].quantile(0.8)

train_mask = model_df["Order_Date"] < split_date
test_mask = ~train_mask

X_train = X.loc[train_mask]
X_test = X.loc[test_mask]

y_train = y.loc[train_mask]
y_test = y.loc[test_mask]

# Encode product names
preprocessor = ColumnTransformer(
    transformers=[
        ("product", OneHotEncoder(handle_unknown="ignore"),
         ["Product_Name"])
    ],
    remainder="passthrough"
)

# Create model pipeline
model = Pipeline(steps=[
    ("preprocessor", preprocessor),
    ("regressor", RandomForestRegressor(
        n_estimators=200,
        random_state=42,
        min_samples_leaf=2
    ))
])

# Train
model.fit(X_train, y_train)

# Evaluate
predictions = model.predict(X_test)

print("MAE:", mean_absolute_error(y_test, predictions))
print("RMSE:", np.sqrt(mean_squared_error(y_test, predictions)))

# Save model
joblib.dump(model, "demand_model.pkl")

print("Model saved successfully!")
