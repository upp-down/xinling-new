"""
心聆 - 配置管理模块

所有配置项从环境变量读取，敏感信息存放在 .env 文件中。
"""
from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path


def _load_env_file() -> None:
    """加载 .env 文件中的环境变量（不覆盖已存在的外部变量）"""
    env_path = Path(__file__).resolve().parent / ".env"
    if not env_path.exists():
        return
    try:
        for raw in env_path.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            k = key.strip()
            if not k:
                continue
            v = value.strip().strip('"').strip("'")
            # 外部注入的环境变量优先级最高
            if os.getenv(k) is None:
                os.environ[k] = v
    except Exception:
        pass


_load_env_file()


@dataclass(frozen=True)
class Config:
    """应用配置（从环境变量读取）"""

    # 服务器
    host: str = os.getenv("HOST", "0.0.0.0")
    port: int = int(os.getenv("PORT", "8080"))

    # 数据库
    database_path: str = os.getenv("DATABASE_PATH", "./xinling.sqlite3")

    # AI 模型（DeepSeek）
    ai_api_key: str = os.getenv("DEEPSEEK_API_KEY", "")
    ai_base_url: str = os.getenv("DEEPSEEK_BASE_URL", "https://api.deepseek.com/v1")
    ai_model: str = os.getenv("DEEPSEEK_MODEL", "deepseek-chat")

    # 音乐 API
    music_api_base_url: str = os.getenv("MUSIC_API_BASE_URL", "http://127.0.0.1:3000")

    # 歌单同步间隔（天）
    playlist_sync_interval_days: int = int(os.getenv("PLAYLIST_SYNC_INTERVAL_DAYS", "30"))


config = Config()
