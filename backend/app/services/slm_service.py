"""
EduAdapt AI - SLM Service
Small Language Model simulation for concise, personalized explanations.
"""
EXPLANATIONS = {
    "photosynthesis": "Photosynthesis is the process plants use to make their own food using sunlight, water and carbon dioxide.",
    "gravity": "Gravity is the force that pulls objects toward each other. On Earth, it pulls everything toward the ground.",
    "fractions": "Fractions show parts of a whole. The bottom number is how many parts the whole is divided into. The top number is how many of those parts you have.",
    "newton": "Newton's laws describe how things move. First: objects keep doing what they're doing unless a force acts on them. Second: heavier things need more force to move. Third: every push has an equal push back.",
    "cells": "Cells are the tiny building blocks of all living things.",
    "water cycle": "The water cycle is how water moves around Earth. Water evaporates, forms clouds, falls as rain, and flows back.",
}
DEFAULT_RESPONSE = "Here is a simple, clear explanation tailored to your learning style. This concept can be broken down into easy steps."


def explain(question: str, style: str = "simple") -> str:
    lower = question.lower()
    for keyword, answer in EXPLANATIONS.items():
        if keyword in lower:
            if style == "example":
                return answer + " For example, imagine a pizza cut into slices!"
            if style == "visual":
                return answer + " Try drawing a picture to visualize this."
            return answer
    return DEFAULT_RESPONSE


def summarize(text: str) -> str:
    sentences = text.split(". ")
    if len(sentences) <= 2:
        return text
    return ". ".join(sentences[:2]) + "."
