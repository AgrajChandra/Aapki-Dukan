from __future__ import annotations

from uuid import UUID
from datetime import datetime
from pydantic import BaseModel, EmailStr, Field


class UserBase(BaseModel):
    email: EmailStr
    full_name: str


class UserCreate(UserBase):
    password: str = Field(min_length=8)
    confirm_password: str = Field(min_length=8)


class UserRead(UserBase):
    id: UUID
    role: str
    created_at: datetime

    class Config:
        from_attributes = True


class UserInDB(UserRead):
    hashed_password: str
