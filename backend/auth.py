import os, datetime
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from jose import jwt
from passlib.hash import bcrypt
from db import get_db
from models import User
from schemas import UserCreate, UserLogin, Token
# New Line added 
from fastapi import Depends, HTTPException, status, Header
from jose import jwt, JWTError


JWT_SECRET = os.getenv("JWT_SECRET", "devsecret")
JWT_ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")

router = APIRouter(prefix="/auth", tags=["auth"])

def get_current_user(authorization: str = Header(None)):
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing token")
    token = authorization.split(" ", 1)[1]
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except JWTError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
    return {"id": payload.get("sub"), "email": payload.get("email")}

@router.get("/me")
def me(user = Depends(get_current_user)):
    return {"user": user}

@router.post("/signup", response_model=Token)
def signup(payload: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == payload.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="User already exists")
    user = User(email=payload.email, password_hash=bcrypt.hash(payload.password))
    db.add(user)
    db.commit()
    db.refresh(user)
    token = jwt.encode(
        {"sub": str(user.id), "email": user.email, "exp": datetime.datetime.utcnow() + datetime.timedelta(days=7)},
        JWT_SECRET, algorithm=JWT_ALGORITHM
    )
    return {"access_token": token, "token_type": "bearer"}

@router.post("/login", response_model=Token)
def login(payload: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user or not bcrypt.verify(payload.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")
    token = jwt.encode(
        {"sub": str(user.id), "email": user.email, "exp": datetime.datetime.utcnow() + datetime.timedelta(days=7)},
        JWT_SECRET, algorithm=JWT_ALGORITHM
    )
    return {"access_token": token, "token_type": "bearer"}
