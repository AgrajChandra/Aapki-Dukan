from pathlib import Path
from pydantic_settings import BaseSettings

BACKEND_DIR = Path(__file__).resolve().parents[2]
ENV_FILE_PATH = BACKEND_DIR / ".env"

class Settings(BaseSettings):
    app_name: str = "Ecommerce API"
    api_v1_prefix: str = "/api"
    secret_key: str
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60
    database_url: str
    env: str = "development"

    class Config:
        env_file = str(ENV_FILE_PATH)
        case_sensitive = False


def get_settings() -> Settings:
    return Settings()  # cached by pydantic-settings
