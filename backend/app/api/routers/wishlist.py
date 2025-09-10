from __future__ import annotations

from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_active_customer
from app.db.session import get_db
from app.db.base import WishlistItem, Product, User
from app.schemas.cart import WishlistItemCreate, WishlistItemRead

router = APIRouter(prefix="/api/wishlist", tags=["wishlist"]) 


@router.get("/", response_model=list[WishlistItemRead])
async def get_wishlist(user: User = Depends(get_current_active_customer), db: AsyncSession = Depends(get_db)) -> list[WishlistItemRead]:
    res = await db.execute(select(WishlistItem).where(WishlistItem.user_id == user.id))
    items = res.scalars().all()
    return [WishlistItemRead.model_validate(i) for i in items]


@router.post("/items/{product_id}", response_model=WishlistItemRead)
async def add_wishlist(product_id: UUID, user: User = Depends(get_current_active_customer), db: AsyncSession = Depends(get_db)) -> WishlistItemRead:
    res = await db.execute(select(Product).where(Product.id == product_id))
    prod = res.scalar_one_or_none()
    if not prod:
        raise HTTPException(status_code=404, detail="Product not found")

    res = await db.execute(select(WishlistItem).where(WishlistItem.user_id == user.id, WishlistItem.product_id == product_id))
    item = res.scalar_one_or_none()
    if item is None:
        item = WishlistItem(user_id=user.id, product_id=product_id)
        db.add(item)
        await db.commit()
    return WishlistItemRead.model_validate(item)


@router.delete("/items/{product_id}")
async def remove_wishlist(product_id: UUID, user: User = Depends(get_current_active_customer), db: AsyncSession = Depends(get_db)) -> dict:
    res = await db.execute(select(WishlistItem).where(WishlistItem.user_id == user.id, WishlistItem.product_id == product_id))
    item = res.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    await db.delete(item)
    await db.commit()
    return {"detail": "removed"}
