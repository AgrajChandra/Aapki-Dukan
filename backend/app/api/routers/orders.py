from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_active_customer
from app.db.session import get_db
from app.db.base import Order, OrderItem, User
from app.schemas.cart import OrderRead, OrderItemRead
from app.services.order_service import checkout_for_user

router = APIRouter(prefix="/api/orders", tags=["orders"]) 


@router.get("/", response_model=list[OrderRead])
async def list_orders(user: User = Depends(get_current_active_customer), db: AsyncSession = Depends(get_db)) -> list[OrderRead]:
    res = await db.execute(select(Order).where(Order.user_id == user.id))
    orders = res.scalars().all()
    return [OrderRead.model_validate(o) for o in orders]


@router.post("/checkout", response_model=OrderRead)
async def checkout(shipping_address: str, user: User = Depends(get_current_active_customer), db: AsyncSession = Depends(get_db)) -> OrderRead:
    try:
        order = await checkout_for_user(user.id, shipping_address, db)
        return OrderRead.model_validate(order)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
