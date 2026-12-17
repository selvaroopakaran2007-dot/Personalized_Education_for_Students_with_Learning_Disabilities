
import numpy as np
import pandas as pd


def generate_student_data(n: int = 500, seed: int = 42) -> pd.DataFrame:
  
    rng = np.random.default_rng(seed)
    focus_duration = rng.normal(25, 10, n).clip(5, 60)
    response_time = rng.normal(15, 5, n).clip(3, 40)
    quiz_accuracy = rng.normal(75, 15, n).clip(30, 100)
    session_frequency = rng.poisson(4, n).clip(1, 10)
    error_rate = rng.normal(0.2, 0.1, n).clip(0, 0.5)

    score = (
        quiz_accuracy * 0.3
        + focus_duration * 0.3
        + session_frequency * 5
        - error_rate * 100
    )
    label = (score > 35).astype(int)

    return pd.DataFrame({
        "focus_duration": focus_duration,
        "response_time": response_time,
        "quiz_accuracy": quiz_accuracy,
        "session_frequency": session_frequency,
        "error_rate": error_rate,
        "label": label,
    })


def save_dataset(n: int = 500, path: str = "ml/datasets/student_data.csv") -> str:
    """Generate and save a dataset to CSV."""
    df = generate_student_data(n)
    df.to_csv(path, index=False)
    return path


if __name__ == "__main__":
    path = save_dataset()
    print(f"Dataset saved to {path}")
    print(f"Shape: {generate_student_data().shape}")
