import asyncio
import re
from pathlib import Path
from uuid import uuid4

import json5
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker

from app.core.config import get_settings
from app.db.base import Category, Product

FRONTEND_MOCK_PATH = Path(__file__).resolve().parents[2] / 'frontend' / 'src' / 'data' / 'mockData.js'


def extract_array(text: str) -> str:
    text = re.sub(r'^\s*export\s+const\s+\w+\s*=\s*', '', text, flags=re.MULTILINE)
    start = text.find('[')
    end = text.rfind(']')
    if start == -1 or end == -1 or end <= start:
        raise ValueError('Could not find array in mockData.js')
    return text[start:end + 1]


async def main():
    settings = get_settings()
    engine = create_async_engine(settings.database_url, echo=False, future=True)
    SessionLocal = async_sessionmaker(bind=engine, expire_on_commit=False, class_=AsyncSession)

    if not FRONTEND_MOCK_PATH.exists():
        print(f"Mock data file not found: {FRONTEND_MOCK_PATH}")
        return

    raw = FRONTEND_MOCK_PATH.read_text(encoding='utf-8')
    arr_text = extract_array(raw)
    products = json5.loads(arr_text)

    async with SessionLocal() as session:
        for p in products:
            cat_name = p.get('category') or 'General'
            res = await session.execute(select(Category).where(Category.name == cat_name))
            cat = res.scalar_one_or_none()
            if cat is None:
                cat = Category(name=cat_name)
                session.add(cat)
                await session.flush()

            # compute fields with fallbacks from frontend keys
            base_price = float(p.get('price') or 0)
            offer_price = p.get('offerPrice')
            if offer_price is not None:
                price_value = float(offer_price)
                try:
                    discount_percent = int(round((base_price - price_value) / base_price * 100)) if base_price else 0
                except Exception:
                    discount_percent = 0
            else:
                price_value = base_price
                discount_percent = 0

            stock_qty = int(p.get('stock') or p.get('stock_quantity') or 0)
            image_url = p.get('imageUrl') or p.get('image_url') or p.get('image') or ''
            gst_slab = int(p.get('gstSlab') or p.get('gst_slab') or 0)
            description = p.get('description') or ''

            # upsert by name
            res = await session.execute(select(Product).where(Product.name == p.get('name')))
            existing = res.scalar_one_or_none()
            if existing is None:
                prod = Product(
                    id=uuid4(),
                    name=p.get('name'),
                    description=description,
                    price=price_value,
                    discount_percent=discount_percent,
                    stock_quantity=stock_qty,
                    image_url=image_url,
                    category_id=cat.id,
                    gst_slab=gst_slab,
                )
                session.add(prod)
            else:
                existing.description = description
                existing.price = price_value
                existing.discount_percent = discount_percent
                existing.stock_quantity = stock_qty
                existing.image_url = image_url
                existing.category_id = cat.id
                existing.gst_slab = gst_slab
        await session.commit()
    await engine.dispose()
    print('Database seeded successfully!')


if __name__ == '__main__':
    asyncio.run(main())
