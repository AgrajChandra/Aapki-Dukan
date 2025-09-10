import asyncio
from uuid import uuid4

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker

from app.core.config import get_settings
from app.core.security import get_password_hash
from app.db.base import Base, User, UserRole


async def create_admin(email: str, full_name: str, password: str) -> None:
    settings = get_settings()
    engine = create_async_engine(settings.database_url, echo=False, future=True)
    SessionLocal = async_sessionmaker(bind=engine, expire_on_commit=False, class_=AsyncSession)

    async with SessionLocal() as session:
        res = await session.execute(select(User).where(User.email == email))
        user = res.scalar_one_or_none()
        if user is None:
            user = User(
                id=uuid4(),
                email=email,
                full_name=full_name,
                hashed_password=get_password_hash(password),
                role=UserRole.admin,
            )
            session.add(user)
            await session.commit()
            print(f"Created admin user: {email}")
        else:
            user.role = UserRole.admin
            user.hashed_password = get_password_hash(password)
            user.full_name = full_name
            await session.commit()
            print(f"Updated existing user to admin: {email}")

    await engine.dispose()


if __name__ == "__main__":
    # hardcoded per user request
    asyncio.run(create_admin(
        email="agarajchandra342@gmail.com",
        full_name="Agraj Chandra",
        password="Agraj@23",
    ))
