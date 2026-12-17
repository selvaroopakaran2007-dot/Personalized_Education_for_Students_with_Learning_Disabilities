"""
EduAdapt AI - Rate Limiting Middleware
Simple in-memory rate limiter for API protection.
"""
import time
from collections import defaultdict
from fastapi import Request, HTTPException, status
from starlette.middleware.base import BaseHTTPMiddleware

RATE_LIMIT = 100  # requests per minute
_window: dict[str, list[float]] = defaultdict(list)


class RateLimitMiddleware(BaseHTTPMiddleware):
    """Limits requests per client IP to RATE_LIMIT per minute."""

    async def dispatch(self, request: Request, call_next):
        client_ip = request.client.host if request.client else "unknown"
        now = time.time()
        _window[client_ip] = [t for t in _window[client_ip] if now - t < 60]
        if len(_window[client_ip]) >= RATE_LIMIT:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Rate limit exceeded. Try again in a minute.",
            )
        _window[client_ip].append(now)
        return await call_next(request)
