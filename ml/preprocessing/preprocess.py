"""
EduAdapt AI - ML Preprocessing
Data cleaning, missing value handling, feature engineering, and scaling.
"""
import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler, LabelEncoder


def clean_data(df: pd.DataFrame) -> pd.DataFrame:
    """Remove duplicates and handle invalid values."""
    df = df.drop_duplicates()
    df = df.replace([np.inf, -np.inf], np.nan)
    return df


def handle_missing_values(df: pd.DataFrame, strategy: str = "median") -> pd.DataFrame:
    """Fill missing values using the specified strategy."""
    if strategy == "median":
        return df.fillna(df.median(numeric_only=True))
    elif strategy == "mean":
        return df.fillna(df.mean(numeric_only=True))
    elif strategy == "zero":
        return df.fillna(0)
    return df.fillna(df.median(numeric_only=True))


def engineer_features(df: pd.DataFrame) -> pd.DataFrame:
    """Create new features from existing data.

    NOTE: Feature engineering increases the feature count beyond the
    original 5 features. This must be kept in sync with the prediction
    code. For simplicity and consistency, the training pipeline does NOT
    use engineered features by default.
    """
    df = df.copy()
    if "focus_duration" in df.columns and "session_frequency" in df.columns:
        df["engagement_score"] = df["focus_duration"] * df["session_frequency"] / 100
    if "quiz_accuracy" in df.columns and "error_rate" in df.columns:
        df["learning_efficiency"] = df["quiz_accuracy"] * (1 - df["error_rate"])
    if "response_time" in df.columns:
        df["response_speed"] = 60 / df["response_time"].clip(lower=1)
    return df


def scale_features(X: np.ndarray) -> tuple[np.ndarray, StandardScaler]:
    """Scale features using StandardScaler."""
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    return X_scaled, scaler


def encode_labels(y: np.ndarray) -> tuple[np.ndarray, LabelEncoder]:
    """Encode string labels to integers."""
    le = LabelEncoder()
    y_encoded = le.fit_transform(y)
    return y_encoded, le


def preprocess_pipeline(df: pd.DataFrame, engineer: bool = False) -> tuple[np.ndarray, np.ndarray, StandardScaler]:
    """Full preprocessing pipeline: clean → fill → (optional engineer) → scale.

    Args:
        df: Input DataFrame with 5 features + label
        engineer: If True, adds 3 engineered features (NOT recommended — changes feature count)

    Returns:
        (X_scaled, y, scaler)
    """
    df = clean_data(df)
    df = handle_missing_values(df, strategy="median")
    if engineer:
        df = engineer_features(df)

    if "label" in df.columns:
        y = df["label"].values
        X = df.drop("label", axis=1).values
    else:
        y = np.zeros(len(df))
        X = df.values

    X_scaled, scaler = scale_features(X)
    return X_scaled, y, scaler