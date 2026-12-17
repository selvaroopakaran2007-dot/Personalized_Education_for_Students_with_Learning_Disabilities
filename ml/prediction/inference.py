"""
EduAdapt AI - ML Inference
Loads the best trained model and makes predictions on new data.
"""
import os
import sys
import numpy as np
import joblib

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", ".."))

MODEL_DIR = os.path.join(os.path.dirname(__file__), "..", "models")


def load_model():
    """Load the best ML model and scaler."""
    model_path = os.path.join(MODEL_DIR, "ml_best.pkl")
    scaler_path = os.path.join(MODEL_DIR, "scaler.pkl")
    if not os.path.exists(model_path):
        from ml.training.train_models import train_and_evaluate
        train_and_evaluate()
    model = joblib.load(model_path)
    scaler = joblib.load(scaler_path)
    return model, scaler


def predict(features: list[float]) -> dict:
    """Make a prediction using the best ML model.

    Args:
        features: [focus_duration, response_time, quiz_accuracy, session_frequency, error_rate]

    Returns:
        dict with prediction, confidence, and model_type
    """
    model, scaler = load_model()
    X = np.array(features).reshape(1, -1)
    X_scaled = scaler.transform(X)
    pred = model.predict(X_scaled)[0]
    confidence = float(model.predict_proba(X_scaled)[0][pred])
    label = "On Track" if pred == 1 else "Needs Support"
    return {"prediction": label, "confidence": round(confidence * 100, 1), "model_type": "ml"}


def get_feature_importance() -> list[dict]:
    """Return feature importance from the best model."""
    model, _ = load_model()
    features = ["focus_duration", "response_time", "quiz_accuracy", "session_frequency", "error_rate"]
    importances = model.feature_importances_
    total = sum(importances)
    return [
        {"feature": f, "importance": round(imp / total, 3)}
        for f, imp in sorted(zip(features, importances), key=lambda x: -x[1])
    ]


if __name__ == "__main__":
    result = predict([25, 15, 75, 4, 0.2])
    print(f"Prediction: {result}")
