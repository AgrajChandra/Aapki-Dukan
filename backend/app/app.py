from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routers import auth as auth_router
from app.api.routers import products as products_router
from app.api.routers import admin as admin_router
from app.api.routers import cart as cart_router
from app.api.routers import wishlist as wishlist_router
from app.api.routers import orders as orders_router

app = FastAPI(title="Ecommerce API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router.router)
app.include_router(products_router.router)
app.include_router(admin_router.router)
app.include_router(cart_router.router)
app.include_router(wishlist_router.router)
app.include_router(orders_router.router)
