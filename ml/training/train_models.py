

import os
import sys
import time
import json
import platform
import numpy as np
import pandas as pd


# ---------------------------------------------------------------------------
# Colorized terminal output (falls back gracefully when ANSI not supported)
# ---------------------------------------------------------------------------
def _supports_color() -> bool:
    """Detect whether the terminal supports ANSI color codes."""
    if platform.system() == "Windows":
        try:
            import colorama

            colorama.init()
            return True
        except Exception:
            return False
    return bool(os.environ.get("TERM")) and os.environ.get("TERM") != "dumb"


_COLOR = _supports_color()

if _COLOR:
    _RESET = "\033[0m"
    _BOLD = "\033[1m"
    _CYAN = "\033[96m"
    _GREEN = "\033[92m"
    _YELLOW = "\033[93m"
    _RED = "\033[91m"
    _BLUE = "\033[94m"
    _MAGENTA = "\033[95m"
else:
    _RESET = _BOLD = _CYAN = _GREEN = _YELLOW = _RED = _BLUE = _MAGENTA = ""


def c(text: str, color: str = "") -> str:
    """Wrap text in an ANSI color if color is supported."""
    return f"{color}{text}{_RESET}" if _COLOR else text


# ---------------------------------------------------------------------------
# scikit-learn imports
# ---------------------------------------------------------------------------
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score,
    confusion_matrix,
)
from sklearn.preprocessing import LabelEncoder, StandardScaler
import joblib

# XGBoost is optional - import it gracefully so the pipeline still runs
# even if the package is not installed.
try:
    from xgboost import XGBClassifier

    _HAS_XGBOOST = True
except Exception:  # pragma: no cover
    _HAS_XGBOOST = False

# Allow running from project root
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", ".."))

from ml.preprocessing.preprocess import preprocess_pipeline
from ml.dataset.generate_data import generate_student_data

# ---------------------------------------------------------------------------
# Paths & configuration
# ---------------------------------------------------------------------------
# Models directory inside the ml module (backward compatibility with inference)
_ML_MODEL_DIR = os.path.join(os.path.dirname(__file__), "..", "models")
os.makedirs(_ML_MODEL_DIR, exist_ok=True)

# Project-root models directory (required save location for the best model)
_PROJECT_ROOT = os.path.join(os.path.dirname(__file__), "..", "..")
_ROOT_MODEL_DIR = os.path.join(_PROJECT_ROOT, "models")
os.makedirs(_ROOT_MODEL_DIR, exist_ok=True)

_BEST_MODEL_PATH = os.path.join(_ROOT_MODEL_DIR, "best_ml_model.pkl")

SEED = 42
TEST_SIZE = 0.2

# Expected input feature order (must match prediction/inference code)
FEATURES = [
    "focus_duration",
    "response_time",
    "quiz_accuracy",
    "session_frequency",
    "error_rate",
]


def build_models() -> dict:
    """Build the dictionary of models to train."""
    models = {
        "Logistic Regression": LogisticRegression(max_iter=1000, random_state=SEED),
        "Decision Tree": DecisionTreeClassifier(random_state=SEED),
        "Random Forest": RandomForestClassifier(n_estimators=100, random_state=SEED),
        "Gradient Boosting": GradientBoostingClassifier(random_state=SEED),
        "Support Vector Machine (SVM)": SVC(probability=True, random_state=SEED),
        "K-Nearest Neighbors (KNN)": KNeighborsClassifier(n_neighbors=5),
    }
    # Add XGBoost only if the package is available
    if _HAS_XGBOOST:
        models["XGBoost"] = XGBClassifier(
            n_estimators=100,
            learning_rate=0.1,
            max_depth=3,
            random_state=SEED,
            eval_metric="logloss",
            use_label_encoder=False,
        )
    else:
        print(
            c(
                "[WARNING] XGBoost not installed. Skipping XGBoost model. "
                "Install it with: pip install xgboost",
                _YELLOW,
            )
        )
    return models


def encode_categorical_features(
    df: pd.DataFrame,
) -> tuple[pd.DataFrame, dict]:
    """Encode categorical (object) columns using LabelEncoder.

    Returns:
        (encoded_df, encoders) where encoders maps column name -> LabelEncoder
    """
    encoders = {}
    df = df.copy()
    for col in df.columns:
        if df[col].dtype == "object":
            le = LabelEncoder()
            df[col] = le.fit_transform(df[col].astype(str))
            encoders[col] = le
    return df, encoders


def load_dataset() -> pd.DataFrame:
    """Load the student learning disability dataset.

    Tries to load a real CSV file if one exists; otherwise falls back to
    generating the synthetic dataset used by the project.
    """
    # Candidate dataset locations (checked in order)
    candidates = [
        os.path.join(_PROJECT_ROOT, "datasets", "raw", "student_data.csv"),
        os.path.join(_PROJECT_ROOT, "datasets", "processed", "student_data.csv"),
        os.path.join(_PROJECT_ROOT, "datasets", "training", "student_data.csv"),
        os.path.join(_PROJECT_ROOT, "ml", "datasets", "student_data.csv"),
    ]
    for path in candidates:
        if os.path.exists(path):
            print(c(f"[INFO] Loaded dataset from {path}", _CYAN))
            return pd.read_csv(path)

    # Fallback: generate the synthetic dataset (same as the project pipeline)
    print(
        c("[INFO] No CSV dataset found. Generating synthetic student dataset...", _CYAN)
    )
    return generate_student_data(500, seed=SEED)


def print_model_report(name: str, metrics: dict) -> None:
    """Print a professional, colorized evaluation report for a single model."""
    divider = "-" * 40
    print()
    print(c(divider, _CYAN))
    print(c(f"  {name}", _BOLD + _CYAN))
    print(c(divider, _CYAN))
    print(f"  {c('Accuracy:', _BOLD)}          {metrics['accuracy']:.2f}%")
    print(f"  {c('Precision:', _BOLD)}         {metrics['precision']:.2f}%")
    print(f"  {c('Recall:', _BOLD)}            {metrics['recall']:.2f}%")
    print(f"  {c('F1 Score:', _BOLD)}          {metrics['f1']:.2f}%")
    print(f"  {c('ROC-AUC:', _BOLD)}           {metrics['roc_auc']:.2f}%")
    print(f"  {c('Training Time:', _BOLD)}     {metrics['training_time']:.2f} s")
    print(f"  {c('Prediction Time:', _BOLD)}   {metrics['prediction_time']:.4f} s")


def print_comparison_table(results: list[dict]) -> None:
    """Print a nicely aligned model comparison table sorted by accuracy."""
    # Sort by accuracy descending
    sorted_results = sorted(results, key=lambda r: r["accuracy"], reverse=True)

    headers = [
        "Model",
        "Accuracy",
        "Precision",
        "Recall",
        "F1 Score",
        "ROC-AUC",
        "Train Time",
        "Predict Time",
    ]
    widths = {
        "Model": 30,
        "Accuracy": 10,
        "Precision": 10,
        "Recall": 10,
        "F1 Score": 10,
        "ROC-AUC": 10,
        "Train Time": 12,
        "Predict Time": 13,
    }

    # Row formatting helper
    def fmt_row(row: list[str]) -> str:
        pad = "  "
        return (
            pad
            + "|"
            + "|".join(str(v).ljust(widths[h]) for v, h in zip(row, headers))
            + "|"
        )

    print()
    print(c("=" * 106, _GREEN))
    print(c("MODEL COMPARISON", _BOLD + _GREEN))
    print(c("=" * 106, _GREEN))
    print(fmt_row(headers))
    print(fmt_row(["-" * widths[h] for h in headers]))
    for r in sorted_results:
        print(
            fmt_row(
                [
                    r["name"],
                    f"{r['accuracy']:.2f}%",
                    f"{r['precision']:.2f}%",
                    f"{r['recall']:.2f}%",
                    f"{r['f1']:.2f}%",
                    f"{r['roc_auc']:.2f}%",
                    f"{r['training_time']:.2f} s",
                    f"{r['prediction_time']:.4f} s",
                ]
            )
        )
    print(c("=" * 106, _GREEN))


def print_best_model(best: dict) -> None:
    """Print the best model selection section."""
    print()
    print(c("=" * 60, _BOLD + _MAGENTA))
    print(c("BEST MACHINE LEARNING MODEL", _BOLD + _MAGENTA))
    print(c("=" * 60, _BOLD + _MAGENTA))
    print(f"  {c('Best Model:', _BOLD)}  {best['name']}")
    print(f"  {c('Accuracy:', _BOLD)}    {best['accuracy']:.2f}%")
    print(f"  {c('Reason:', _BOLD)}      {best['reason']}")


def train_and_evaluate() -> dict:
    """Run the full ML pipeline and return per-model results.

    Returns:
        dict: mapping model name -> metrics dict
    """
    # ------------------------------------------------------------------
    # 1. Load dataset
    # ------------------------------------------------------------------
    df = load_dataset()
    print(c(f"[INFO] Dataset shape: {df.shape}", _CYAN))

    # ------------------------------------------------------------------
    # 2. Encode categorical features (if any)
    # ------------------------------------------------------------------
    df, encoders = encode_categorical_features(df)

    # ------------------------------------------------------------------
    # 3. Preprocessing: clean -> missing values -> scale -> labels
    # ------------------------------------------------------------------
    # engineer=False keeps feature count consistent with prediction code
    X, y, scaler = preprocess_pipeline(df, engineer=False)

    # ------------------------------------------------------------------
    # 4. Train/Test split
    # ------------------------------------------------------------------
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=TEST_SIZE, random_state=SEED, stratify=y
    )
    print(
        c(
            f"[INFO] Train size: {X_train.shape[0]} | " f"Test size: {X_test.shape[0]}",
            _CYAN,
        )
    )

    # ------------------------------------------------------------------
    # 5. Train, evaluate, and report every model
    # ------------------------------------------------------------------
    models = build_models()
    results: dict[str, dict] = {}
    results_list: list[dict] = []

    for name, model in models.items():
        try:
            # --- Training ---
            train_start = time.time()
            model.fit(X_train, y_train)
            training_time = time.time() - train_start

            # --- Prediction ---
            pred_start = time.time()
            y_pred = model.predict(X_test)
            prediction_time = time.time() - pred_start

            # --- Probabilities for ROC-AUC ---
            if hasattr(model, "predict_proba"):
                y_proba = model.predict_proba(X_test)[:, 1]
            else:
                y_proba = y_pred

            # --- Metrics ---
            accuracy = accuracy_score(y_test, y_pred) * 100
            precision = precision_score(y_test, y_pred, zero_division=0) * 100
            recall = recall_score(y_test, y_pred, zero_division=0) * 100
            f1 = f1_score(y_test, y_pred, zero_division=0) * 100
            roc_auc = roc_auc_score(y_test, y_proba) * 100

            metrics = {
                "name": name,
                "accuracy": accuracy,
                "precision": precision,
                "recall": recall,
                "f1": f1,
                "roc_auc": roc_auc,
                "training_time": training_time,
                "prediction_time": prediction_time,
                "confusion_matrix": confusion_matrix(y_test, y_pred).tolist(),
            }
            results[name] = metrics
            results_list.append(metrics)

            # --- Print professional report for this model ---
            print_model_report(name, metrics)

        except Exception as e:
            print(
                c(
                    f"[ERROR] Failed to train {name}: {e}",
                    _RED,
                )
            )
            continue

    # ------------------------------------------------------------------
    # 6. Comparison table (sorted by accuracy)
    # ------------------------------------------------------------------
    print_comparison_table(results_list)

    # ------------------------------------------------------------------
    # 7. Determine best model (highest accuracy)
    # ------------------------------------------------------------------
    best = max(results_list, key=lambda r: r["accuracy"])
    best["reason"] = (
        f"Highest Accuracy ({best['accuracy']:.2f}%) with "
        f"F1 Score {best['f1']:.2f}% and ROC-AUC {best['roc_auc']:.2f}%."
    )
    print_best_model(best)

    # ------------------------------------------------------------------
    # 8. Save the best model (required path + backward-compatible paths)
    # ------------------------------------------------------------------
    best_model = models[best["name"]]
    try:
        # Required save location
        joblib.dump(best_model, _BEST_MODEL_PATH)
        print(c(f"[OK] Best model saved to {_BEST_MODEL_PATH}", _GREEN))

        # Backward-compatible: keep ml/models/ml_best.pkl + scaler.pkl
        # so the existing inference.py continues to work.
        joblib.dump(best_model, os.path.join(_ML_MODEL_DIR, "ml_best.pkl"))
        joblib.dump(scaler, os.path.join(_ML_MODEL_DIR, "scaler.pkl"))
        print(c(f"[OK] Backward-compatible model saved to {_ML_MODEL_DIR}", _GREEN))

        # Save metrics JSON
        with open(os.path.join(_ML_MODEL_DIR, "metrics.json"), "w") as f:
            json.dump(
                {
                    k: {
                        kk: (vv if not isinstance(vv, np.number) else float(vv))
                        for kk, vv in v.items()
                    }
                    for k, v in results.items()
                },
                f,
                indent=2,
            )
    except Exception as e:
        print(c(f"[ERROR] Failed to save model: {e}", _RED))

    # ------------------------------------------------------------------
    # 9. Completion message
    # ------------------------------------------------------------------
    print()
    print(c("=" * 60, _GREEN))
    print(c("Machine Learning Pipeline Completed Successfully.", _BOLD + _GREEN))
    print(c("=" * 60, _GREEN))

    return results


if __name__ == "__main__":
    print(c("=" * 60, _BLUE))
    print(c("EduAdapt AI - Machine Learning Pipeline", _BOLD + _BLUE))
    print(c("=" * 60, _BLUE))
    try:
        train_and_evaluate()
    except Exception as e:
        print(c(f"\n[FATAL] Pipeline failed: {e}", _RED))
        sys.exit(1)
