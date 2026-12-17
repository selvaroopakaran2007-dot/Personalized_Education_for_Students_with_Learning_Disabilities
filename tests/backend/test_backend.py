#!/usr/bin/env python3
"""Test script for EduAdapt AI backend."""
import sys
import os
import json
import time
import threading
import urllib.request
import urllib.error

sys.path.insert(0, os.path.dirname(__file__))

BASE_URL = "http://127.0.0.1:8000"

passed = 0
failed = 0


def check(name: str, condition: bool, detail: str = ""):
    global passed, failed
    if condition:
        passed += 1
        print(f"  PASS: {name}")
    else:
        failed += 1
        print(f"  FAIL: {name} {detail}")


def api_call(method: str, path: str, data: dict | None = None, token: str | None = None):
    url = BASE_URL + path
    body = json.dumps(data).encode() if data else None
    req = urllib.request.Request(
        url,
        data=body,
        headers={"Content-Type": "application/json"},
        method=method,
    )
    if token:
        req.add_header("Authorization", f"Bearer {token}")
    try:
        resp = urllib.request.urlopen(req)
        return json.loads(resp.read().decode())
    except urllib.error.HTTPError as e:
        return {"error": e.code, "detail": e.read().decode()}


def main():
    print("Starting EduAdapt AI backend tests...\n")

    # Test 1: Health check
    print("1. Health Check")
    result = api_call("GET", "/health")
    check("health returns status", "status" in result and result["status"] == "healthy", str(result))

    # Test 2: Root endpoint
    print("\n2. Root Endpoint")
    result = api_call("GET", "/")
    check("root returns name", "name" in result and result["name"] == "EduAdapt AI", str(result))

    # Test 3: Registration
    print("\n3. Registration")
    result = api_call("POST", "/api/v1/auth/register", {
        "name": "Test User",
        "email": "test2@eduadapt.ai",
        "password": "password123",
        "role": "student",
    })
    check("register returns token", "access_token" in result, str(result))

    # Test 4: Login
    print("\n4. Login (Demo User)")
    result = api_call("POST", "/api/v1/auth/login", {
        "email": "alex.johnson@eduadapt.ai",
        "password": "password123",
    })
    check("login returns token", "access_token" in result, str(result))
    token = result.get("access_token", "")
    check("login returns role", result.get("role") == "student", str(result))

    # Test 5: Student profile
    print("\n5. Student Profile")
    result = api_call("GET", "/api/v1/students/b0000000-0000-0000-0000-000000000001/profile")
    check("profile has preferences", "preferences" in result, str(result))

    # Test 6: Recommendations
    print("\n6. Student Recommendations")
    result = api_call("GET", "/api/v1/students/b0000000-0000-0000-0000-000000000001/recommendations")
    check("recommendations is list", isinstance(result, list) and len(result) > 0, str(result))

    # Test 7: Progress
    print("\n7. Student Progress")
    result = api_call("GET", "/api/v1/students/b0000000-0000-0000-0000-000000000001/progress")
    check("progress has learning_score", "learning_score" in result, str(result))

    # Test 8: Analytics
    print("\n8. Analytics")
    result = api_call("GET", "/api/v1/analytics/b0000000-0000-0000-0000-000000000001")
    check("analytics has learning_score", "learning_score" in result, str(result))

    # Test 9: Teacher analytics
    print("\n9. Teacher Analytics")
    result = api_call("GET", "/api/v1/analytics/teacher/overview")
    check("teacher has students", "students" in result, str(result))

    # Test 10: Admin analytics
    print("\n10. Admin Analytics")
    result = api_call("GET", "/api/v1/analytics/admin/system")
    check("admin has users", "total_users" in result, str(result))

    # Test 11: ML predict
    print("\n11. ML Predict")
    result = api_call("POST", "/api/v1/ai/ml/predict", {"features": [25, 15, 75, 4, 0.2]})
    check("ml predict has prediction", result.get("prediction") in ("On Track", "Needs Support"), str(result))

    # Test 12: NLP analyze
    print("\n12. NLP Analyze")
    result = api_call("POST", "/api/v1/ai/nlp/analyze", {"text": "I am frustrated with fractions"})
    check("nlp has difficulty", "difficulty" in result, str(result))

    # Test 13: SLM explain
    print("\n13. SLM Explain")
    result = api_call("POST", "/api/v1/ai/explain", {"question": "What is photosynthesis?"})
    check("explain has answer", "answer" in result and len(result["answer"]) > 10, str(result))

    # Test 14: GenAI generate content
    print("\n14. GenAI Generate Content")
    result = api_call("POST", "/api/v1/ai/generate-content", {
        "topic": "Fractions",
        "preference": "Step-by-Step",
        "difficulty": "Beginner",
    })
    check("genai has content", "content" in result and len(result["content"]) > 20, str(result))

    # Test 15: Agent tutor
    print("\n15. Agent Tutor")
    result = api_call("POST", "/api/v1/ai/agent/tutor", {
        "message": "What is a fraction?",
        "student_id": "b0000000-0000-0000-0000-000000000001",
    })
    check("agent has reply", "reply" in result and len(result["reply"]) > 10, str(result))

    # Test 16: DL predict
    print("\n16. DL Predict")
    result = api_call("POST", "/api/v1/ai/dl/predict", {"features": [0.5] * 40})
    check("dl predict has prediction", result.get("prediction") in ("On Track", "Needs Support"), str(result))

    # Test 17: DL metrics
    print("\n17. DL Metrics")
    result = api_call("GET", "/api/v1/ai/dl/metrics")
    check("dl metrics returns dict", isinstance(result, dict), str(result))

    # Test 18: DL comparison
    print("\n18. DL Comparison")
    result = api_call("GET", "/api/v1/ai/dl/comparison")
    check("dl comparison is list", isinstance(result, list), str(result))

    # Test 19: ML metrics
    print("\n19. ML Metrics")
    result = api_call("GET", "/api/v1/ai/ml/metrics")
    check("ml metrics is list", isinstance(result, list) and len(result) > 0, str(result))

    # Test 20: Feature importance
    print("\n20. Feature Importance")
    result = api_call("GET", "/api/v1/ai/ml/feature-importance")
    check("feature importance is list", isinstance(result, list), str(result))

    print(f"\n{'='*50}")
    print(f"RESULTS: {passed} passed, {failed} failed")
    print(f"{'='*50}")
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    sys.exit(main())