import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    classification_report,
    confusion_matrix,
    roc_auc_score
)
from sklearn.metrics import mean_absolute_error, mean_squared_error
import numpy as np
import joblib
from sklearn.ensemble import RandomForestRegressor

df = pd.read_csv(r"C:\Users\ADMIN\Desktop\ecommerce\data\cleaned_ecommerce.csv")

features = [
    'Quantity',
    'Unit_Price_INR',
    'Discount_Percent',
    'Product_Name',
    'Category',
    'City',
    'Sales_Channel',
    'Payment_Method'
]
X = df[features].copy()
y = df["Cancelled"].copy()


X_train,X_test,y_train,y_test = train_test_split(X,y,test_size = 0.2, random_state=42, stratify=y)

numerical_features = [
    "Quantity",
    "Unit_Price_INR",
    "Discount_Percent"
]

categorical_features = [
    "Product_Name",
    "Category",
    "City",
    "Sales_Channel",
    "Payment_Method"
]

numerical_transformer = Pipeline(steps=[
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler",StandardScaler())
])

categorical_transformer = Pipeline(steps=[
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("encoder", OneHotEncoder(
        handle_unknown="ignore",
        drop="first"
    ))
])

preprocessor = ColumnTransformer(
    transformers = [
        ("num", numerical_transformer,numerical_features),
        ("cat", categorical_transformer, categorical_features)
    ]
)

model = Pipeline(steps=[
    ("preprocessor", preprocessor),
    ("classifier", LogisticRegression(
        max_iter=1000,
        class_weight="balanced"
    ))
])

model.fit(X_train,y_train)
y_pred = model.predict(X_test)
y_prob = model.predict_proba(X_test)[:,1]
print("Model Train Complete")

print("Accuracy:", accuracy_score(y_test, y_pred))

print("Precision:", precision_score(
    y_test, y_pred, zero_division=0
))

print("Recall:", recall_score(
    y_test, y_pred, zero_division=0
))

print("F1 Score:", f1_score(
    y_test, y_pred, zero_division=0
))

print("\nClassification Report:")
print(classification_report(y_test, y_pred))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, y_pred))

print("\nROC-AUC:", roc_auc_score(y_test, y_prob))

from sklearn.dummy import DummyClassifier
from sklearn.metrics import accuracy_score, classification_report

dummy_model = DummyClassifier(strategy="most_frequent")

dummy_model.fit(X_train, y_train)

dummy_pred = dummy_model.predict(X_test)

print("Dummy Accuracy:", accuracy_score(y_test, dummy_pred))

print(classification_report(y_test, dummy_pred))