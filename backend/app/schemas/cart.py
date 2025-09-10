from __future__ import annotations

from uuid import UUID
from datetime import datetime
from pydantic import BaseModel


class CartItemBase(BaseModel):
    product_id: UUID
    quantity: int


class CartItemCreate(CartItemBase):
    pass


class CartItemRead(CartItemBase):
    user_id: UUID

    class Config:
        from_attributes = True


class WishlistItemBase(BaseModel):
    product_id: UUID


class WishlistItemCreate(WishlistItemBase):
    pass


class WishlistItemRead(WishlistItemBase):
    user_id: UUID

    class Config:
        from_attributes = True


class OrderItemRead(BaseModel):
    id: int
    product_id: UUID
    quantity: int
    price_at_purchase: float

    class Config:
        from_attributes = True


class OrderRead(BaseModel):
    id: UUID
    user_id: UUID
    total_amount: float
    status: str
    shipping_address: str
    created_at: datetime
    items: list[OrderItemRead]

    class Config:
        from_attributes = True
