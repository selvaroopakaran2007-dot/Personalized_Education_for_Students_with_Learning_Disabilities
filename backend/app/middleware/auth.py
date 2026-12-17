"""
EduAdapt AI - JWT Authentication Middleware
Verifies JWT tokens and attaches user info to requests.
"""
from fastapi import Request, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from starlette.middleware.base import BaseHTTPMiddleware

from app.core.security import decode_access_token


security_scheme = HTTPBearer(auto_error=False)


async def get_current_user(request: Request) -> dict | None:
    """Extract and verify the JWT token from the Authorization header."""
    auth = request.headers.get("Authorization")
    if not auth or not auth.startswith("Bearer "):
        return None
    token = auth.split(" ")[1]
    try:
        payload = decode_access_token(token)
        return {"id": payload["sub"], "role": payload.get("role"), "name": payload.get("name")}
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )


class AuthMiddleware(BaseHTTPMiddleware):
    """Middleware that logs all requests (does not block — routes handle auth individually)."""

    async def dispatch(self, request: Request, call_next):
        response = await call_next(request)
        return response
