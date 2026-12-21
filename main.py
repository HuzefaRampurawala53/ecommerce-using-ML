from sympy.vector import deloperator
import numpy as np
import pandas as pd
# import matplotlib.pyplot as plt
df = pd.DataFrame()
df = pd.read_csv(r"C:\Users\ADMIN\Desktop\ecommerce\data\ecommerce_sales_dataset.csv")
# Cleaning is done
df["Discount_Percent"].fillna(df["Discount_Percent"].median(), inplace=True)
df['City'].fillna("Unknown", inplace=True)
duplicates = df[df.duplicated(subset=["Order_ID"])]
df["Payment_Method"].fillna(df["Payment_Method"].mode()[0], inplace = True)


df['Order_Date'] = pd.to_datetime(df['Order_Date'],errors = 'coerce')

# EDA Tasks

total_revenue = df["Sales_INR"].sum()
total_profit = df["Profit_INR"].sum()
total_orders = df["Order_ID"].nunique()
total_units = df["Quantity"].sum()

profit_margin = (total_profit / total_revenue) * 100
average_order_value = total_revenue / total_orders

print("Total Revenue:", round(total_revenue,2))
print("Total Profit:", total_profit)
print("Total Orders:", total_orders)
print("Total Units Sold:", total_units)
print("Profit Margin:", round(profit_margin, 2), "%")
print("Average Order Value:", round(average_order_value, 2))

#Product Performance Analysis

# def plot_bar(series, title, xlabel, ylabel, color="steelblue"):
#     """Plot a bar chart for a pandas Series."""
#     plt.figure(figsize=(8, 4.5))
#     if isinstance(series.index, pd.MultiIndex):
#         labels = [" - ".join(map(str, idx)) for idx in series.index]
#     else:
#         labels = series.index.astype(str)
#     plt.bar(labels, series.values, color=color)
#     plt.title(title)
#     plt.xlabel(xlabel)
#     plt.ylabel(ylabel)
#     plt.xticks(rotation=30, ha="right")
#     plt.tight_layout()


top5 = df.groupby('Product_Name')['Quantity'].sum().sort_values(ascending=False).head(5)
print(top5)
# plot_bar(top5, "Top 5 Products by Quantity Sold", "Product Name", "Quantity")

top5_by_revenue = df.groupby('Product_Name')['Sales_INR'].sum().sort_values(ascending=False).head(5)
print(top5_by_revenue)
# plot_bar(top5_by_revenue, "Top 5 Products by Revenue", "Product Name", "Sales (INR)", color="seagreen")



delivered = df[df['Order_Status'] == "Delivered"]

top5_bottom = delivered.groupby('Product_Name')['Quantity'].sum().sort_values(ascending=True).head(5)
print(top5_bottom)
# plot_bar(top5_bottom, "Bottom 5 Delivered Products by Quantity", "Product Name", "Quantity", color="indianred")

top5_revenue = delivered.groupby('Product_Name')["Sales_INR"].sum().sort_values(ascending = False).head(5)
print(top5_revenue)
# plot_bar(top5_revenue, "Top 5 Delivered Products by Revenue", "Product Name", "Sales (INR)", color="darkorange")

category_revenue = delivered.groupby('Category')["Sales_INR"].sum().sort_values(ascending = False).head(5)
print(category_revenue)
# plot_bar(category_revenue, "Top 5 Categories by Revenue (Delivered)", "Category", "Sales (INR)", color="mediumpurple")

monthly_sales = (
    delivered.groupby(delivered['Order_Date'].dt.to_period('M'))['Sales_INR']
    .sum()
    .sort_values(ascending=False)
    .head(5)
)

print(monthly_sales)
# plot_bar(monthly_sales, "Top 5 Months by Sales (Delivered)", "Month", "Sales (INR)", color="teal")
monthly_categoty_sales = (
    delivered.groupby([delivered['Order_Date'].dt.to_period('M'), 'Category'])['Sales_INR']
    .sum()
    .sort_values(ascending=False)
    .head(5)
)

print(monthly_categoty_sales)
# plot_bar(monthly_categoty_sales, "Top 5 Month-Category Sales (Delivered)", "Month - Category", "Sales (INR)", color="slateblue")
# plt.show()
monthly_orders = (
    delivered.groupby(
        delivered['Order_Date'].dt.to_period('M')
    )['Order_ID']
    .nunique()
)

print(monthly_orders)