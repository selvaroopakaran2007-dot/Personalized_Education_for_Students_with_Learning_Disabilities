"""
EduAdapt AI - Agentic AI Tutor Service
Simulates an agentic AI tutor with perception, memory, reasoning, planning, and action.
"""
_memory: dict[str, dict] = {}

RESPONSES = [
    "I can see from your recent activity that you're doing great with visual problems. Let's try a word problem with a real-world example.",
    "Based on your learning profile, you prefer step-by-step explanations. Let me break this down one step at a time.",
    "I've noticed your focus is highest in the first 15 minutes. Let's do a quick 10-minute session with a short break.",
    "Great question! Let me explain that in a simple way. Think of it like building blocks.",
    "I remember from last session that you found fractions tricky. Let's review with a visual example first.",
]

TOPIC_RESPONSES = {
    "fraction": "Let's learn fractions step by step. A fraction like 3/4 means you have 3 parts out of 4 equal parts. Imagine a pizza cut into 4 slices — if you eat 3, you've eaten 3/4!",
    "photo": "Photosynthesis is the process plants use to make their own food. They take in sunlight, water, and CO2, and produce sugar and oxygen.",
    "gravity": "Gravity is the force that pulls objects toward each other. On Earth, it pulls everything toward the ground.",
    "algebra": "Algebra is like solving puzzles with numbers. We use letters (like x) to represent unknown numbers.",
}


def tutor(message: str, student_id: str | None = None) -> dict:
    lower = message.lower()
    topic = _perceive(lower)
    context = _recall(student_id)
    reply = _plan_and_act(lower, topic, context)
    if student_id:
        _remember(student_id, {"last_topic": topic, "last_message": message})
    return {"reply": reply, "action": f"Adapting to {topic}" if topic else "General support"}


def _perceive(text: str) -> str:
    for key in TOPIC_RESPONSES:
        if key in text:
            return key
    return "general"


def _recall(student_id: str | None) -> dict:
    if not student_id:
        return {}
    return _memory.get(student_id, {})


def _remember(student_id: str, data: dict) -> None:
    if student_id not in _memory:
        _memory[student_id] = {}
    _memory[student_id].update(data)


def _plan_and_act(text: str, topic: str, context: dict) -> str:
    if topic in TOPIC_RESPONSES:
        return TOPIC_RESPONSES[topic]
    idx = len(context) % len(RESPONSES)
    return RESPONSES[idx]
