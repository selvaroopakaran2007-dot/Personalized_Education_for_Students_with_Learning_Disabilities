"""
EduAdapt AI - NLP Service
Analyzes student responses, teacher observations, and educational text.
"""
import re

DIFFICULTY_KEYWORDS = {
    "fractions": "Fractions — mathematical notation confusion",
    "algebra": "Algebra — abstract symbol manipulation",
    "reading": "Reading comprehension difficulty",
    "spelling": "Spelling and decoding difficulty",
    "attention": "Attention and focus difficulty",
    "focus": "Attention and focus difficulty",
}

EMOTION_KEYWORDS = {
    "frustrated": "Frustration / Low confidence",
    "confused": "Confusion / Uncertainty",
    "hard": "Frustration / Low confidence",
    "difficult": "Frustration / Low confidence",
    "happy": "Positive / Engaged",
    "excited": "Positive / Engaged",
    "understand": "Neutral / Learning",
    "great": "Positive / Confident",
}

CONCEPT_PATTERNS = [
    r"\b(fractions|decimals|percentages|algebra|geometry|photosynthesis|gravity|cells|atoms)\b",
    r"\b(reading|spelling|writing|grammar|vocabulary)\b",
    r"\b(numbers|equations|formulas|calculations)\b",
]


def analyze_text(text: str) -> dict:
    lower = text.lower()
    difficulty = "General learning difficulty"
    for keyword, label in DIFFICULTY_KEYWORDS.items():
        if keyword in lower:
            difficulty = label
            break
    concepts = []
    for pattern in CONCEPT_PATTERNS:
        concepts.extend(re.findall(pattern, lower))
    if not concepts:
        concepts = ["General learning concepts"]
    concepts = list(dict.fromkeys(concepts))
    emotion = "Neutral / Focused"
    for keyword, label in EMOTION_KEYWORDS.items():
        if keyword in lower:
            emotion = label
            break
    intervention = _suggest_intervention(difficulty, emotion)
    simplified = _simplify_text(text)
    return {
        "difficulty": difficulty,
        "concepts": concepts[:5],
        "emotion": emotion,
        "intervention": intervention,
        "simplified": simplified,
    }


def _suggest_intervention(difficulty: str, emotion: str) -> str:
    if "Frustration" in emotion:
        return "Start with a confidence-building activity. Use visual aids and break content into small, manageable steps."
    if "Confusion" in emotion:
        return "Provide a clear, step-by-step explanation with a concrete example. Use diagrams."
    if "mathematical" in difficulty.lower():
        return "Use visual representation (pizza model). Break into step-by-step with diagrams."
    if "attention" in difficulty.lower() or "focus" in difficulty.lower():
        return "Use short 10-15 minute sessions with frequent breaks. Include interactive elements."
    return "Continue with personalized content. Monitor progress and adjust difficulty as needed."


def _simplify_text(text: str) -> str:
    replacements = {
        "utilize": "use", "subsequently": "then", "furthermore": "also",
        "nevertheless": "but", "approximately": "about", "demonstrate": "show",
        "fundamental": "basic", "comprehend": "understand", "facilitate": "help",
    }
    result = text
    for old, new in replacements.items():
        result = re.sub(r"\b" + old + r"\b", new, result, flags=re.IGNORECASE)
    return result
