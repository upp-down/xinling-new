"""
心聆 - JWT 认证中间件

功能：
1. generate_token(user_id) - 生成 JWT Token
2. verify_token(token) - 验证 Token 并返回 user_id
3. require_auth() - Flask 装饰器，保护需要登录的接口
"""
from __future__ import annotations

import os
import functools
from datetime import datetime, timedelta, timezone

import jwt
from flask import request, jsonify, g

# JWT 密钥（从环境变量读取，未设置则使用默认值）
JWT_SECRET = os.getenv("JWT_SECRET", "xinling-jwt-secret-change-in-production")
JWT_ALGORITHM = "HS256"
JWT_EXPIRE_HOURS = 72  # Token 有效期 72 小时


def generate_token(user_id: str) -> str:
    """
    生成 JWT Token。

    参数:
        user_id: 用户ID

    返回:
        JWT Token 字符串
    """
    payload = {
        "user_id": user_id,
        "exp": datetime.now(timezone.utc) + timedelta(hours=JWT_EXPIRE_HOURS),
        "iat": datetime.now(timezone.utc),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def verify_token(token: str) -> dict | None:
    """
    验证 JWT Token。

    参数:
        token: JWT Token 字符串

    返回:
        解码后的 payload 字典，验证失败返回 None
    """
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None


def require_auth():
    """
    Flask 装饰器：要求请求携带有效的 JWT Token。

    使用方式:
        @app.route("/api/xxx")
        @require_auth()
        def xxx():
            user_id = g.user_id  # 从 Token 中解析出的 user_id
            ...

    错误响应:
        401 {"code": 1003, "message": "未授权", "data": null}
    """
    def decorator(f):
        @functools.wraps(f)
        def wrapper(*args, **kwargs):
            # 从 Authorization 头获取 Token
            auth_header = request.headers.get("Authorization", "")
            if not auth_header.startswith("Bearer "):
                return jsonify({
                    "code": 1003,
                    "message": "缺少认证Token",
                    "data": None
                }), 401

            token = auth_header[7:]  # 去掉 "Bearer " 前缀
            payload = verify_token(token)

            if payload is None:
                return jsonify({
                    "code": 1003,
                    "message": "Token无效或已过期，请重新登录",
                    "data": None
                }), 401

            # 将 user_id 注入 Flask 的 g 对象
            g.user_id = payload.get("user_id", "")
            if not g.user_id:
                return jsonify({
                    "code": 1003,
                    "message": "Token中缺少用户信息",
                    "data": None
                }), 401

            return f(*args, **kwargs)
        return wrapper
    return decorator
