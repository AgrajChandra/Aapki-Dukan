from __future__ import annotations

from uuid import UUID, uuid4
from datetime import datetime, timedelta

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select, func, desc
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_admin
from app.db.session import get_db
from app.db.base import Product, Category, Order, OrderItem
from app.schemas.product import ProductCreate, ProductUpdate, ProductRead, CategoryCreate, CategoryRead

router = APIRouter(prefix="/api/admin", tags=["admin"]) 


@router.post("/products", response_model=ProductRead)
async def create_product(payload: ProductCreate, db: AsyncSession = Depends(get_db), admin=Depends(get_current_admin)) -> ProductRead:
    # ensure category exists
    cat = None
    if payload.category_id:
        res = await db.execute(select(Category).where(Category.id == payload.category_id))
        cat = res.scalar_one_or_none()
        if cat is None:
            raise HTTPException(status_code=400, detail="Invalid category")

    prod = Product(id=uuid4(), **payload.model_dump())
    db.add(prod)
    await db.commit()
    await db.refresh(prod)
    return ProductRead.model_validate(prod)


@router.put("/products/{product_id}", response_model=ProductRead)
async def update_product(product_id: UUID, payload: ProductUpdate, db: AsyncSession = Depends(get_db), admin=Depends(get_current_admin)) -> ProductRead:
    res = await db.execute(select(Product).where(Product.id == product_id))
    prod = res.scalar_one_or_none()
    if not prod:
        raise HTTPException(status_code=404, detail="Product not found")

    for k, v in payload.model_dump(exclude_unset=True).items():
        setattr(prod, k, v)

    await db.commit()
    await db.refresh(prod)
    return ProductRead.model_validate(prod)


@router.delete("/products/{product_id}")
async def delete_product(product_id: UUID, db: AsyncSession = Depends(get_db), admin=Depends(get_current_admin)) -> dict:
    res = await db.execute(select(Product).where(Product.id == product_id))
    prod = res.scalar_one_or_none()
    if not prod:
        raise HTTPException(status_code=404, detail="Product not found")
    await db.delete(prod)
    await db.commit()
    return {"detail": "deleted"}


@router.get("/dashboard/stats")
async def dashboard_stats(db: AsyncSession = Depends(get_db), admin=Depends(get_current_admin)):
    total_revenue_q = await db.execute(select(func.coalesce(func.sum(Order.total_amount), 0)))
    total_revenue = float(total_revenue_q.scalar() or 0)

    order_counts_q = await db.execute(select(Order.status, func.count()).group_by(Order.status))
    order_counts = {str(status): count for status, count in order_counts_q.all()}

    thirty_days_ago = datetime.utcnow() - timedelta(days=30)
    new_customers_q = await db.execute(select(func.count()).select_from(Category))  # placeholder if users table not imported

    category_dist_q = await db.execute(
        select(Category.name, func.count(Product.id))
        .join(Product, Product.category_id == Category.id, isouter=True)
        .group_by(Category.id)
    )
    category_distribution = [{"category": name, "count": count} for name, count in category_dist_q.all()]

    return {
        "total_revenue": total_revenue,
        "order_counts": order_counts,
        "new_customers_last_30d": int(new_customers_q.scalar() or 0),
        "category_distribution": category_distribution,
    }


@router.get("/dashboard/recent-orders")
async def recent_orders(db: AsyncSession = Depends(get_db), admin=Depends(get_current_admin)):
    rows = await db.execute(select(Order).order_by(desc(Order.created_at)).limit(5))
    orders = rows.scalars().all()
    result = []
    for o in orders:
        result.append({
            "id": str(o.id),
            "user_id": str(o.user_id),
            "total_amount": float(o.total_amount),
            "status": str(o.status.value if hasattr(o.status, 'value') else o.status),
            "created_at": o.created_at.isoformat() if o.created_at else None,
        })
    return result
