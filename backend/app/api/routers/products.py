from __future__ import annotations

from typing import Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select, or_, asc, desc
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.db.base import Product, Category
from app.schemas.product import ProductRead

router = APIRouter(prefix="/api/products", tags=["products"]) 


@router.get("/", response_model=list[ProductRead])
async def list_products(
    search: Optional[str] = Query(None),
    category: Optional[str | int] = Query(None),
    gst_slab: Optional[int] = Query(None),
    sort_by: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
) -> list[ProductRead]:
    stmt = select(Product)

    if search:
        like = f"%{search}%"
        stmt = stmt.where(or_(Product.name.ilike(like), Product.description.ilike(like)))

    if category is not None:
        if isinstance(category, int) or (isinstance(category, str) and category.isdigit()):
            stmt = stmt.where(Product.category_id == int(category))
        else:
            sub = select(Category.id).where(Category.name == str(category))
            stmt = stmt.where(Product.category_id.in_(sub))

    if gst_slab is not None:
        stmt = stmt.where(Product.gst_slab == gst_slab)

    if sort_by == "price_asc":
        stmt = stmt.order_by(asc(Product.price))
    elif sort_by == "price_desc":
        stmt = stmt.order_by(desc(Product.price))
    elif sort_by == "name_asc":
        stmt = stmt.order_by(asc(Product.name))
    elif sort_by == "name_desc":
        stmt = stmt.order_by(desc(Product.name))
    elif sort_by == "newest":
        stmt = stmt.order_by(desc(Product.created_at))

    res = await db.execute(stmt)
    items = res.scalars().all()
    return [ProductRead.model_validate(p) for p in items]


@router.get("/{product_id}", response_model=ProductRead)
async def get_product(product_id: UUID, db: AsyncSession = Depends(get_db)) -> ProductRead:
    res = await db.execute(select(Product).where(Product.id == product_id))
    prod = res.scalar_one_or_none()
    if not prod:
        raise HTTPException(status_code=404, detail="Product not found")
    return ProductRead.model_validate(prod)
