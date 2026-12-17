"""
EduAdapt AI - DL Data Generator
Generates synthetic sequential learning data for DL model training.
"""
import numpy as np


def generate_sequence_data(n: int = 500, seq_len: int = 10, n_features: int = 4, seed: int = 42) -> tuple:
    """Generate synthetic sequential student learning data.

    Each sample is a sequence of `seq_len` timesteps with `n_features` features.
    The label is based on the trend in the first feature across the sequence.

    Returns:
        X: shape (n, seq_len, n_features)
        y: shape (n,) — 1 = On Track, 0 = Needs Support
    """
    rng = np.random.default_rng(seed)
    X = rng.normal(0, 1, (n, seq_len, n_features)).astype(np.float32)
    trend = np.mean(X[:, :, 0], axis=1)
    y = (trend > 0).astype(np.float32)
    return X, y


def generate_prediction_sequence(features: list[float], seq_len: int = 10, n_features: int = 4) -> np.ndarray:
    """Reshape a flat feature vector into a sequence for DL prediction."""
    arr = np.array(features, dtype=np.float32)
    needed = seq_len * n_features
    if len(arr) < needed:
        arr = np.pad(arr, (0, needed - len(arr)))
    return arr[:needed].reshape(1, seq_len, n_features)


if __name__ == "__main__":
    X, y = generate_sequence_data()
    print(f"X shape: {X.shape}, y shape: {y.shape}")
    print(f"Positive samples: {int(y.sum())}/{len(y)}")
