from __future__ import annotations

from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_active_customer
from app.db.session import get_db
from app.db.base import CartItem, Product, User
from app.schemas.cart import CartItemCreate, CartItemRead

router = APIRouter(prefix="/api/cart", tags=["cart"]) 


@router.get("/", response_model=list[CartItemRead])
async def get_cart(user: User = Depends(get_current_active_customer), db: AsyncSession = Depends(get_db)) -> list[CartItemRead]:
    res = await db.execute(select(CartItem).where(CartItem.user_id == user.id))
    items = res.scalars().all()
    return [CartItemRead.model_validate(i) for i in items]


@router.post("/items", response_model=CartItemRead)
async def add_item(payload: CartItemCreate, user: User = Depends(get_current_active_customer), db: AsyncSession = Depends(get_db)) -> CartItemRead:
    # ensure product exists
    res = await db.execute(select(Product).where(Product.id == payload.product_id))
    prod = res.scalar_one_or_none()
    if not prod:
        raise HTTPException(status_code=404, detail="Product not found")

    res = await db.execute(select(CartItem).where(CartItem.user_id == user.id, CartItem.product_id == payload.product_id))
    item = res.scalar_one_or_none()
    if item:
        item.quantity = payload.quantity
    else:
        item = CartItem(user_id=user.id, product_id=payload.product_id, quantity=payload.quantity)
        db.add(item)
    await db.commit()
    return CartItemRead.model_validate(item)


@router.put("/items/{product_id}", response_model=CartItemRead)
async def update_item(product_id: UUID, payload: CartItemCreate, user: User = Depends(get_current_active_customer), db: AsyncSession = Depends(get_db)) -> CartItemRead:
    res = await db.execute(select(CartItem).where(CartItem.user_id == user.id, CartItem.product_id == product_id))
    item = res.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    item.quantity = payload.quantity
    await db.commit()
    return CartItemRead.model_validate(item)


@router.delete("/items/{product_id}")
async def remove_item(product_id: UUID, user: User = Depends(get_current_active_customer), db: AsyncSession = Depends(get_db)) -> dict:
    res = await db.execute(select(CartItem).where(CartItem.user_id == user.id, CartItem.product_id == product_id))
    item = res.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    await db.delete(item)
    await db.commit()
    return {"detail": "removed"}
