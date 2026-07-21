"""
心聆 - 数据库管理模块

使用 SQLite 数据库，WAL 模式，线程安全。
"""
from __future__ import annotations

import sqlite3
import threading
from pathlib import Path

# 线程本地存储，保证每个线程使用独立的连接
_local = threading.local()

# 数据库文件路径（在 app.py 中可通过 config 覆盖）
_db_path: str = "./xinling.sqlite3"


def set_db_path(path: str) -> None:
    """设置数据库文件路径（需在 init_db 前调用）"""
    global _db_path
    _db_path = path


def get_connection() -> sqlite3.Connection:
    """获取当前线程的数据库连接（懒初始化）"""
    conn = getattr(_local, "conn", None)
    if conn is None:
        conn = sqlite3.connect(
            _db_path,
            timeout=10,
            check_same_thread=False,
        )
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA foreign_keys=ON")
        conn.row_factory = sqlite3.Row
        _local.conn = conn
    return conn


def close_connection() -> None:
    """关闭当前线程的数据库连接"""
    conn = getattr(_local, "conn", None)
    if conn is not None:
        try:
            conn.close()
        except Exception:
            pass
        _local.conn = None


def init_db() -> None:
    """
    初始化数据库表结构（幂等操作，可重复调用）。
    """
    conn = get_connection()
    conn.executescript("""
        -- 1. 用户表
        CREATE TABLE IF NOT EXISTS users (
            id            INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id       TEXT NOT NULL UNIQUE,
            phone         TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            nickname      TEXT DEFAULT '心聆用户',
            avatar_url    TEXT DEFAULT '',
            gender        TEXT DEFAULT 'unknown',
            created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);

        -- 2. 情绪记录表
        CREATE TABLE IF NOT EXISTS moods (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id    TEXT NOT NULL,
            date       TEXT NOT NULL,
            emotion    TEXT NOT NULL,
            note       TEXT DEFAULT '',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_moods_user_date ON moods(user_id, date);

        -- 3. 收藏表
        CREATE TABLE IF NOT EXISTS favorites (
            id           INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id      TEXT NOT NULL,
            music_id     TEXT NOT NULL,
            title        TEXT NOT NULL,
            artist       TEXT DEFAULT '',
            cover_url    TEXT DEFAULT '',
            collected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(user_id, music_id)
        );
        CREATE INDEX IF NOT EXISTS idx_favorites_user_time ON favorites(user_id, collected_at);

        -- 4. 播放历史表
        CREATE TABLE IF NOT EXISTS recent_played (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id    TEXT NOT NULL,
            music_id   TEXT NOT NULL,
            title      TEXT NOT NULL,
            artist     TEXT DEFAULT '',
            cover_url  TEXT DEFAULT '',
            played_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_recent_user_time ON recent_played(user_id, played_at);

        -- 5. 聊天记录表
        CREATE TABLE IF NOT EXISTS treehole_messages (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id    TEXT NOT NULL,
            seq        INTEGER NOT NULL,
            msg_type   TEXT NOT NULL,
            text       TEXT DEFAULT '',
            song_json  TEXT DEFAULT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_treehole_user_seq ON treehole_messages(user_id, seq);

        -- 6. 心理量表表
        CREATE TABLE IF NOT EXISTS questionnaire (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id    TEXT NOT NULL,
            date       TEXT NOT NULL,
            type       TEXT NOT NULL,
            score      INTEGER NOT NULL,
            level      TEXT NOT NULL,
            details    TEXT DEFAULT '{}',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_questionnaire_user_time ON questionnaire(user_id, created_at);

        -- 7. 用户偏好表
        CREATE TABLE IF NOT EXISTS user_preferences (
            id                        INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id                   TEXT NOT NULL UNIQUE,
            preferred_music_genres    TEXT DEFAULT '[]',
            preferred_healing_methods TEXT DEFAULT '[]',
            notification_enabled      BOOLEAN DEFAULT 1,
            updated_at                TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        -- 8. 验证码表
        CREATE TABLE IF NOT EXISTS verification_codes (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            phone      TEXT NOT NULL,
            code       TEXT NOT NULL,
            expires_at TIMESTAMP NOT NULL,
            used       BOOLEAN DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_vcodes_phone ON verification_codes(phone);
    """)
    conn.commit()


# ==================== 通用查询工具 ====================

def fetch_one(sql: str, params: tuple = ()) -> dict | None:
    """查询单条记录，返回字典或 None"""
    conn = get_connection()
    row = conn.execute(sql, params).fetchone()
    return dict(row) if row else None


def fetch_all(sql: str, params: tuple = ()) -> list[dict]:
    """查询多条记录，返回字典列表"""
    conn = get_connection()
    rows = conn.execute(sql, params).fetchall()
    return [dict(r) for r in rows]


def execute(sql: str, params: tuple = ()) -> int:
    """执行写操作，返回 lastrowid"""
    conn = get_connection()
    cursor = conn.execute(sql, params)
    conn.commit()
    return cursor.lastrowid


def execute_many(sql: str, params_list: list[tuple]) -> None:
    """批量执行写操作"""
    conn = get_connection()
    conn.executemany(sql, params_list)
    conn.commit()
