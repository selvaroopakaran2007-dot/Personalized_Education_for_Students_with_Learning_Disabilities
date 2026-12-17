"""
EduAdapt AI - Complete Deep Learning Training Script

Models:
1. ANN / Dense Neural Network
2. Simple RNN
3. LSTM
4. GRU
5. 1D CNN
6. CNN + LSTM
7. Transformer Encoder

Run:
    python -m dl.training.train_model
"""

import os
import sys
import time
import json
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", ".."))

# ---------------------------------------------------------------------------
# TensorFlow
# ---------------------------------------------------------------------------

try:
    import tensorflow as tf
    from tensorflow import keras
    from tensorflow.keras import layers

    TF_AVAILABLE = True

except ImportError:
    TF_AVAILABLE = False


# ---------------------------------------------------------------------------
# Project paths
# ---------------------------------------------------------------------------

MODEL_DIR = os.path.join(
    os.path.dirname(__file__),
    "..",
    "models"
)

CHECKPOINT_DIR = os.path.join(
    os.path.dirname(__file__),
    "..",
    "checkpoints"
)

os.makedirs(MODEL_DIR, exist_ok=True)
os.makedirs(CHECKPOINT_DIR, exist_ok=True)


SEED = 42

if TF_AVAILABLE:
    tf.random.set_seed(SEED)
    np.random.seed(SEED)


# ---------------------------------------------------------------------------
# Generate sequential student learning data
# ---------------------------------------------------------------------------

def generate_data(
    samples=500,
    seq_len=10,
    n_features=4
):
    """
    Generate synthetic sequential student learning data.

    Features:
        1. Focus duration
        2. Response time
        3. Quiz accuracy
        4. Session frequency
    """

    np.random.seed(SEED)

    X = np.random.random(
        (samples, seq_len, n_features)
    ).astype(np.float32)

    # Simple synthetic target
    score = (
        X[:, :, 0].mean(axis=1)
        + X[:, :, 2].mean(axis=1)
        + X[:, :, 3].mean(axis=1)
        - X[:, :, 1].mean(axis=1)
    )

    threshold = np.median(score)

    y = (
        score > threshold
    ).astype(np.float32)

    return X, y


# ---------------------------------------------------------------------------
# 1. ANN / Dense Neural Network
# ---------------------------------------------------------------------------

def build_ann_model(
    seq_len=10,
    n_features=4
):

    model = keras.Sequential([
        layers.Input(
            shape=(seq_len, n_features)
        ),

        layers.Flatten(),

        layers.Dense(
            128,
            activation="relu"
        ),

        layers.Dropout(0.3),

        layers.Dense(
            64,
            activation="relu"
        ),

        layers.Dropout(0.2),

        layers.Dense(
            32,
            activation="relu"
        ),

        layers.Dense(
            1,
            activation="sigmoid"
        )
    ])

    model.compile(
        optimizer="adam",
        loss="binary_crossentropy",
        metrics=["accuracy"]
    )

    return model


# ---------------------------------------------------------------------------
# 2. Simple RNN
# ---------------------------------------------------------------------------

def build_rnn_model(
    seq_len=10,
    n_features=4
):

    model = keras.Sequential([
        layers.Input(
            shape=(seq_len, n_features)
        ),

        layers.SimpleRNN(
            64,
            return_sequences=True
        ),

        layers.Dropout(0.2),

        layers.SimpleRNN(
            32
        ),

        layers.Dropout(0.2),

        layers.Dense(
            16,
            activation="relu"
        ),

        layers.Dense(
            1,
            activation="sigmoid"
        )
    ])

    model.compile(
        optimizer="adam",
        loss="binary_crossentropy",
        metrics=["accuracy"]
    )

    return model


# ---------------------------------------------------------------------------
# 3. LSTM
# ---------------------------------------------------------------------------

def build_lstm_model(
    seq_len=10,
    n_features=4
):

    model = keras.Sequential([
        layers.Input(
            shape=(seq_len, n_features)
        ),

        layers.LSTM(
            64,
            return_sequences=True
        ),

        layers.Dropout(0.2),

        layers.LSTM(
            32
        ),

        layers.Dropout(0.2),

        layers.Dense(
            16,
            activation="relu"
        ),

        layers.Dense(
            1,
            activation="sigmoid"
        )
    ])

    model.compile(
        optimizer="adam",
        loss="binary_crossentropy",
        metrics=["accuracy"]
    )

    return model


# ---------------------------------------------------------------------------
# 4. GRU
# ---------------------------------------------------------------------------

def build_gru_model(
    seq_len=10,
    n_features=4
):

    model = keras.Sequential([
        layers.Input(
            shape=(seq_len, n_features)
        ),

        layers.GRU(
            64,
            return_sequences=True
        ),

        layers.Dropout(0.2),

        layers.GRU(
            32
        ),

        layers.Dropout(0.2),

        layers.Dense(
            16,
            activation="relu"
        ),

        layers.Dense(
            1,
            activation="sigmoid"
        )
    ])

    model.compile(
        optimizer="adam",
        loss="binary_crossentropy",
        metrics=["accuracy"]
    )

    return model


# ---------------------------------------------------------------------------
# 5. CNN
# ---------------------------------------------------------------------------

def build_cnn_model(
    seq_len=10,
    n_features=4
):

    model = keras.Sequential([
        layers.Input(
            shape=(seq_len, n_features)
        ),

        layers.Conv1D(
            filters=64,
            kernel_size=3,
            activation="relu"
        ),

        layers.MaxPooling1D(
            pool_size=2
        ),

        layers.Conv1D(
            filters=32,
            kernel_size=3,
            activation="relu"
        ),

        layers.GlobalAveragePooling1D(),

        layers.Dense(
            32,
            activation="relu"
        ),

        layers.Dropout(0.2),

        layers.Dense(
            1,
            activation="sigmoid"
        )
    ])

    model.compile(
        optimizer="adam",
        loss="binary_crossentropy",
        metrics=["accuracy"]
    )

    return model


# ---------------------------------------------------------------------------
# 6. CNN + LSTM
# ---------------------------------------------------------------------------

def build_cnn_lstm_model(
    seq_len=10,
    n_features=4
):

    model = keras.Sequential([
        layers.Input(
            shape=(seq_len, n_features)
        ),

        layers.Conv1D(
            filters=64,
            kernel_size=3,
            activation="relu",
            padding="same"
        ),

        layers.MaxPooling1D(
            pool_size=2
        ),

        layers.LSTM(
            64
        ),

        layers.Dropout(0.2),

        layers.Dense(
            32,
            activation="relu"
        ),

        layers.Dense(
            1,
            activation="sigmoid"
        )
    ])

    model.compile(
        optimizer="adam",
        loss="binary_crossentropy",
        metrics=["accuracy"]
    )

    return model


# ---------------------------------------------------------------------------
# 7. Transformer Encoder
# ---------------------------------------------------------------------------

class TransformerBlock(layers.Layer):

    def __init__(
        self,
        embed_dim,
        num_heads,
        ff_dim,
        rate=0.1
    ):
        super().__init__()

        self.att = layers.MultiHeadAttention(
            num_heads=num_heads,
            key_dim=embed_dim
        )

        self.ffn = keras.Sequential([
            layers.Dense(
                ff_dim,
                activation="relu"
            ),

            layers.Dense(
                embed_dim
            )
        ])

        self.layernorm1 = layers.LayerNormalization(
            epsilon=1e-6
        )

        self.layernorm2 = layers.LayerNormalization(
            epsilon=1e-6
        )

        self.dropout1 = layers.Dropout(rate)
        self.dropout2 = layers.Dropout(rate)

    def call(
        self,
        inputs,
        training=False
    ):

        attention_output = self.att(
            inputs,
            inputs
        )

        attention_output = self.dropout1(
            attention_output,
            training=training
        )

        out1 = self.layernorm1(
            inputs + attention_output
        )

        ffn_output = self.ffn(
            out1
        )

        ffn_output = self.dropout2(
            ffn_output,
            training=training
        )

        return self.layernorm2(
            out1 + ffn_output
        )


def build_transformer_model(
    seq_len=10,
    n_features=4
):

    inputs = keras.Input(
        shape=(seq_len, n_features)
    )

    x = layers.Dense(
        32
    )(inputs)

    x = TransformerBlock(
        embed_dim=32,
        num_heads=2,
        ff_dim=64
    )(x)

    x = layers.GlobalAveragePooling1D()(x)

    x = layers.Dense(
        32,
        activation="relu"
    )(x)

    x = layers.Dropout(0.2)(x)

    outputs = layers.Dense(
        1,
        activation="sigmoid"
    )(x)

    model = keras.Model(
        inputs=inputs,
        outputs=outputs
    )

    model.compile(
        optimizer="adam",
        loss="binary_crossentropy",
        metrics=["accuracy"]
    )

    return model


# ---------------------------------------------------------------------------
# Build all models
# ---------------------------------------------------------------------------

def build_all_models():

    return {

        "ANN": build_ann_model(),

        "Simple RNN": build_rnn_model(),

        "LSTM": build_lstm_model(),

        "GRU": build_gru_model(),

        "CNN": build_cnn_model(),

        "CNN-LSTM": build_cnn_lstm_model(),

        "Transformer": build_transformer_model()
    }


# ---------------------------------------------------------------------------
# Train one model
# ---------------------------------------------------------------------------

def train_model(
    name,
    model,
    X_train,
    y_train,
    X_val,
    y_val,
    epochs=20,
    batch_size=32
):

    print("\n" + "=" * 60)
    print(f"Training {name}")
    print("=" * 60)

    checkpoint_path = os.path.join(
        CHECKPOINT_DIR,
        name.lower().replace(" ", "_").replace("-", "_")
        + "_best.keras"
    )

    checkpoint = keras.callbacks.ModelCheckpoint(
        checkpoint_path,
        monitor="val_accuracy",
        save_best_only=True,
        mode="max"
    )

    start = time.time()

    history = model.fit(
        X_train,
        y_train,
        validation_data=(
            X_val,
            y_val
        ),
        epochs=epochs,
        batch_size=batch_size,
        verbose=1,
        callbacks=[checkpoint]
    )

    training_time = time.time() - start

    best_accuracy = max(
        history.history["val_accuracy"]
    )

    model_path = os.path.join(
        MODEL_DIR,
        name.lower().replace(" ", "_").replace("-", "_")
        + ".keras"
    )

    model.save(model_path)

    print(
        f"\n{name} completed!"
    )

    print(
        f"Best Validation Accuracy: "
        f"{best_accuracy * 100:.2f}%"
    )

    print(
        f"Training Time: "
        f"{training_time:.2f} seconds"
    )

    return {
        "model": name,
        "accuracy": round(
            best_accuracy * 100,
            2
        ),
        "training_time": round(
            training_time,
            2
        ),
        "model_path": model_path
    }


# ---------------------------------------------------------------------------
# Train all models
# ---------------------------------------------------------------------------

def train_all_models(
    epochs=20,
    batch_size=32
):

    if not TF_AVAILABLE:

        print(
            "TensorFlow not installed."
        )

        print(
            "Install using:"
        )

        print(
            "pip install tensorflow"
        )

        return {}

    print(
        "\nEduAdapt AI - Deep Learning Pipeline"
    )

    print(
        "=" * 60
    )

    # Generate data

    X, y = generate_data(
        samples=500,
        seq_len=10,
        n_features=4
    )

    # Train / validation split

    split = int(
        0.8 * len(X)
    )

    X_train = X[:split]
    X_val = X[split:]

    y_train = y[:split]
    y_val = y[split:]

    print(
        f"Dataset shape: {X.shape}"
    )

    print(
        f"Training samples: {len(X_train)}"
    )

    print(
        f"Validation samples: {len(X_val)}"
    )

    # Build models

    models = build_all_models()

    results = []

    # Train each model

    for name, model in models.items():

        try:

            result = train_model(
                name,
                model,
                X_train,
                y_train,
                X_val,
                y_val,
                epochs,
                batch_size
            )

            results.append(result)

        except Exception as e:

            print(
                f"[ERROR] {name}: {e}"
            )

    # Sort models by accuracy

    results.sort(
        key=lambda x: x["accuracy"],
        reverse=True
    )

    # Save results

    results_path = os.path.join(
        MODEL_DIR,
        "dl_model_comparison.json"
    )

    with open(
        results_path,
        "w"
    ) as f:

        json.dump(
            results,
            f,
            indent=2
        )

    # Print comparison

    print("\n")
    print("=" * 80)
    print("DEEP LEARNING MODEL COMPARISON")
    print("=" * 80)

    print(
        f"{'Model':<20}"
        f"{'Accuracy':<15}"
        f"{'Training Time':<20}"
    )

    print("-" * 80)

    for result in results:

        print(
            f"{result['model']:<20}"
            f"{result['accuracy']:.2f}%"
            f"{'':<8}"
            f"{result['training_time']:.2f} sec"
        )

    print("=" * 80)

    # Best model

    if results:

        best = results[0]

        print(
            "\nBEST DEEP LEARNING MODEL"
        )

        print(
            f"Model: {best['model']}"
        )

        print(
            f"Accuracy: {best['accuracy']:.2f}%"
        )

        print(
            f"Training Time: "
            f"{best['training_time']:.2f} seconds"
        )

    print(
        "\nDL Pipeline Completed Successfully."
    )

    return results


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

if __name__ == "__main__":

    train_all_models(
        epochs=20,
        batch_size=32
    )