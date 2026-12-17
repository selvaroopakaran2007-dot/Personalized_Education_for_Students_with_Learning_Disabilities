"""
EduAdapt AI - Generative AI Service
Creates personalized educational content based on topic, preference, and difficulty.
"""
TEMPLATES = {
    "Simple Text": "Here is a simple explanation of {topic}:\n\n{topic} is a key concept that helps us understand how things work. Let's break it down:\n\n1. What it is\n2. Why it matters\n3. How it works\n4. A real-world example\n\nThis concept builds on what you already know.",
    "Visual": "Visual Learning Guide: {topic}\n\nImagine {topic} as a picture. Draw a diagram with these parts:\n- The main idea in the center\n- Arrows showing connections\n- Labels for each component\n\nVisual tip: Color-code different parts.",
    "Example Based": "Understanding {topic} with Examples:\n\nExample 1: Think about {topic} in your daily life.\nExample 2: Consider how {topic} works in a familiar situation.\nExample 3: Try this yourself with a simple exercise.",
    "Story Based": "A Story About {topic}:\n\nOnce upon a time, a student named Alex was curious about {topic}. Step by step, Alex learned each part, and soon {topic} made perfect sense. You can too!",
    "Step-by-Step": "Step-by-Step Guide to {topic}:\n\nStep 1: Understand the basic definition.\nStep 2: Learn why it matters.\nStep 3: See how it works with an example.\nStep 4: Practice with a simple exercise.\nStep 5: Review and test yourself.",
    "Quiz": "Quick Quiz on {topic}:\n\n1. What is the main idea of {topic}?\n2. Can you give an example?\n3. Why is {topic} important?\n4. How would you explain it to a friend?\n5. What questions do you still have?",
}
DIFFICULTY_PREFIX = {
    "Beginner": "Let's start with the basics.",
    "Intermediate": "Let's go a bit deeper.",
    "Advanced": "Let's explore this in detail.",
}


def generate_content(topic: str, preference: str = "Step-by-Step", difficulty: str = "Beginner") -> str:
    template = TEMPLATES.get(preference, TEMPLATES["Simple Text"])
    prefix = DIFFICULTY_PREFIX.get(difficulty, "")
    content = template.format(topic=topic)
    if prefix:
        content = f"{prefix}\n\n{content}"
    return content
