from __future__ import annotations

from uuid import UUID
from datetime import datetime
from pydantic import BaseModel


class CategoryBase(BaseModel):
    name: str


class CategoryCreate(CategoryBase):
    pass


class CategoryRead(CategoryBase):
    id: int

    class Config:
        from_attributes = True


class ProductBase(BaseModel):
    name: str
    description: str
    price: float
    discount_percent: int = 0
    stock_quantity: int
    image_url: str
    category_id: int
    gst_slab: int = 0


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: str | None = None
    description: str | None = None
    price: float | None = None
    discount_percent: int | None = None
    stock_quantity: int | None = None
    image_url: str | None = None
    category_id: int | None = None
    gst_slab: int | None = None


class ProductRead(ProductBase):
    id: UUID
    created_at: datetime

    class Config:
        from_attributes = True
