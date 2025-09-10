from app.app import app

# health endpoint remains
@app.get("/health")
async def health_check():
    return {"status": "ok"}
