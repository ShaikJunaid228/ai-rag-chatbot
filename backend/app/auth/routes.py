from fastapi import APIRouter
from pydantic import BaseModel, EmailStr

from app.auth.hashing import hash_password
from app.auth.jwt_handler import create_access_token

router = APIRouter(prefix="/auth", tags=["Auth"])


class AuthRequest(BaseModel):
    email: EmailStr
    password: str


@router.post("/register")
def register(req: AuthRequest):
    # Replace this in-memory response with a real database insert in Phase 11.
    return {
        "email": req.email,
        "password_hash": hash_password(req.password),
        "message": "Wire this route to PostgreSQL before production use.",
    }


@router.post("/login")
def login(req: AuthRequest):
    # Replace this demo login with database lookup + password verification.
    token = create_access_token({"sub": req.email})
    return {"access_token": token, "token_type": "bearer"}
