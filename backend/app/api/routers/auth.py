from __future__ import annotations

from datetime import timedelta
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.security import create_access_token, verify_password, get_password_hash
from app.db.session import get_db
from app.db.base import User, UserRole
from app.schemas.user import UserCreate, UserRead
from app.schemas.token import Token
from app.api.deps import get_current_user

router = APIRouter(prefix="/api/auth", tags=["auth"]) 


@router.post("/register", response_model=UserRead, status_code=201)
async def register(user_in: UserCreate, db: AsyncSession = Depends(get_db)) -> UserRead:
    email_norm = user_in.email.strip().lower()
    if user_in.password != user_in.confirm_password:
        raise HTTPException(status_code=400, detail="Passwords do not match")

    res = await db.execute(select(User).where(func.lower(User.email) == email_norm))
    if res.scalar_one_or_none() is not None:
        raise HTTPException(status_code=409, detail="Email already registered")

    user = User(
        id=uuid4(),
        email=email_norm,
        full_name=user_in.full_name.strip(),
        hashed_password=get_password_hash(user_in.password),
        role=UserRole.customer,
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)
    return UserRead.model_validate(user)


@router.post("/login/customer", response_model=Token)
async def login_customer(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: AsyncSession = Depends(get_db),
) -> Token:
    email_norm = form_data.username.strip().lower()
    res = await db.execute(select(User).where(func.lower(User.email) == email_norm))
    user = res.scalar_one_or_none()
    if user is None or user.role != UserRole.customer or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect email or password")

    token = create_access_token(subject=str(user.id))
    return Token(access_token=token)


@router.post("/login/admin", response_model=Token)
async def login_admin(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: AsyncSession = Depends(get_db),
) -> Token:
    email_norm = form_data.username.strip().lower()
    res = await db.execute(select(User).where(func.lower(User.email) == email_norm))
    user = res.scalar_one_or_none()
    if user is None or user.role != UserRole.admin or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect email or password")

    token = create_access_token(subject=str(user.id))
    return Token(access_token=token)


@router.get("/users/me", response_model=UserRead)
async def read_users_me(current_user: User = Depends(get_current_user)) -> UserRead:
    return UserRead.model_validate(current_user)
