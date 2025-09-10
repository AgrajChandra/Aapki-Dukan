from __future__ import annotations

import os
from logging.config import fileConfig

from sqlalchemy import pool
from sqlalchemy.engine import Connection
from sqlalchemy.ext.asyncio import AsyncEngine, create_async_engine
from alembic import context

from app.db.base import Base  # import models metadata
from app.core.config import get_settings

# this is the Alembic Config object, which provides
# access to the values within the .ini file in use.
config = context.config

# Interpret the config file for Python logging.
# This line sets up loggers basically.
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

settings = get_settings()

target_metadata = Base.metadata


def _mask_password_in_url(url: str) -> str:
    try:
        if "@" in url and ":" in url.split("@", 1)[0]:
            before_at = url.split("@", 1)[0]
            after_at = url.split("@", 1)[1]
            scheme_user = before_at.split("://", 1)[0] + "://" + before_at.split("://", 1)[1].split(":", 1)[0]
            return f"{scheme_user}:***@{after_at}"
    except Exception:
        pass
    return url


def get_url() -> str:
    db_url = str(settings.database_url)
    # Safe logging before Alembic context is configured
    print("[alembic] Using DATABASE_URL:", _mask_password_in_url(db_url))
    return db_url


def run_migrations_offline() -> None:
    url = get_url()
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
        compare_type=True,
        compare_server_default=True,
    )

    with context.begin_transaction():
        context.run_migrations()


def do_run_migrations(connection: Connection) -> None:
    context.configure(
        connection=connection, target_metadata=target_metadata, compare_type=True, compare_server_default=True
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    connectable = create_async_engine(get_url(), poolclass=pool.NullPool)

    async def run_migrations() -> None:
        async with connectable.connect() as connection:
            await connection.run_sync(do_run_migrations)

    import asyncio

    asyncio.run(run_migrations())


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
