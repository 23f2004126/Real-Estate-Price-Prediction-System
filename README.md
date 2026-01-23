# Bangalore House Price Prediction (ML Deployment)

This project implements an end-to-end machine learning system to predict house prices in Bangalore using a regression model and deploys it using a Flask REST API.

![alt text](image.png)
---

## Problem Statement

Given property details such as:
- Total area (square feet)  
- Number of bedrooms (BHK)  
- Number of bathrooms  
- Location  

predict the **house price in Lakhs**.

---

## Machine Learning Pipeline

### Data Processing
- Removed missing and inconsistent entries  
- Handled outliers in price per square foot  
- Encoded categorical location feature using one-hot encoding  

### Features Used
- `total_sqft` (numerical)  
- `bath` (numerical)  
- `bhk` (numerical)  
- `location` (one-hot encoded categorical)  

### Target Variable
- House price in Lakhs  

---

## Model Details

- Algorithm: **Linear Regression (scikit-learn)**  
- Input Vector:
  - First 3 columns: `total_sqft`, `bath`, `bhk`  
  - Remaining columns: One-hot encoded locations  

- Output:
  - Predicted house price in Lakhs  

The trained model was serialized using `pickle` and feature columns were stored in `columns.json`.

---

## Model Deployment

- Built a Flask backend to serve predictions  
- Exposed REST APIs:
  - `GET /get_location_names` → returns all supported locations  
  - `POST /predict_home_price` → returns predicted price  

Example request:

```bash
curl -X POST http://127.0.0.1:5000/predict_home_price \
-d total_sqft=1000 \
-d location="1st phase jp nagar" \
-d bhk=3 \
-d bath=3

---
