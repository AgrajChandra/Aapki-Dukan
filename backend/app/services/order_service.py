from __future__ import annotations

from decimal import Decimal
from uuid import uuid4
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.base import CartItem, Order, OrderItem, Product, OrderStatus


async def checkout_for_user(user_id, shipping_address: str, db: AsyncSession) -> Order:
    # read cart
    res = await db.execute(select(CartItem).where(CartItem.user_id == user_id))
    cart_items = res.scalars().all()
    if not cart_items:
        raise ValueError("Cart is empty")

    total = Decimal("0.00")
    order = Order(id=uuid4(), user_id=user_id, total_amount=Decimal("0.00"), status=OrderStatus.pending, shipping_address=shipping_address)
    db.add(order)
    await db.flush()

    for item in cart_items:
        prod_res = await db.execute(select(Product).where(Product.id == item.product_id))
        product = prod_res.scalar_one()
        price = Decimal(str(product.price))
        discount = Decimal(str(product.discount_percent or 0))
        effective = price * (Decimal("100") - discount) / Decimal("100")
        line_total = effective * Decimal(item.quantity)
        total += line_total

        order_item = OrderItem(order_id=order.id, product_id=product.id, quantity=item.quantity, price_at_purchase=effective)
        db.add(order_item)

        product.stock_quantity = max(0, (product.stock_quantity or 0) - item.quantity)

    order.total_amount = total

    # clear cart
    for item in cart_items:
        await db.delete(item)

    await db.commit()
    await db.refresh(order)
    return order
