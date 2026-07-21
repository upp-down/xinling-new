"""
心聆 - 认证路由

包含：注册、登录（密码/验证码）、获取用户信息、更新用户信息
"""
from __future__ import annotations

import hashlib
import os
import secrets
import time

from flask import Blueprint, request, g
from werkzeug.security import generate_password_hash, check_password_hash

from database import fetch_one, execute
from middleware.auth import generate_token, require_auth
from utils import success, bad_request, unauthorized, server_error

auth_bp = Blueprint("auth", __name__)

# 模拟验证码（开发阶段固定为 123456）
MOCK_CODE = "123456"


# ==================== 工具函数 ====================

def _generate_user_id() -> str:
    """生成唯一用户ID: user_{timestamp}_{hex}"""
    ts = int(time.time() * 1000)
    rand = secrets.token_hex(4)
    return f"user_{ts}_{rand}"


def _validate_phone(phone: str) -> bool:
    """验证手机号格式（中国大陆）"""
    import re
    return bool(re.match(r"^1\d{10}$", phone))


# ==================== 发送验证码 ====================

@auth_bp.route("/api/auth/send-code", methods=["POST"])
def send_code():
    """
    发送短信验证码（开发阶段返回模拟验证码）。

    请求: {"phone": "13800138000"}
    响应: {"code": 0, "message": "ok", "data": {"success": true}}
    """
    data = request.get_json(silent=True) or {}
    phone = str(data.get("phone", "")).strip()

    if not _validate_phone(phone):
        return bad_request("请输入正确的11位手机号")

    # 开发阶段：固定验证码，存入数据库
    from datetime import datetime, timedelta
    expires_at = (datetime.utcnow() + timedelta(minutes=5)).isoformat()

    # 清除该手机号的旧验证码
    execute(
        "DELETE FROM verification_codes WHERE phone = ?",
        (phone,)
    )

    # 插入新验证码
    execute(
        "INSERT INTO verification_codes (phone, code, expires_at) VALUES (?, ?, ?)",
        (phone, MOCK_CODE, expires_at)
    )

    return success({"success": True, "devCode": MOCK_CODE})  # devCode 仅开发阶段返回


# ==================== 注册 ====================

@auth_bp.route("/api/auth/register", methods=["POST"])
def register():
    """
    用户注册。

    请求: {"phone": "13800138000", "password": "123456", "code": "123456"}
    响应: {"code": 0, "message": "ok", "data": {"userId": "user_xxx", "token": "eyJ..."}}
    """
    data = request.get_json(silent=True) or {}
    phone = str(data.get("phone", "")).strip()
    password = str(data.get("password", "")).strip()
    code = str(data.get("code", "")).strip()

    # 参数校验
    if not _validate_phone(phone):
        return bad_request("请输入正确的11位手机号")
    if len(password) < 6:
        return bad_request("密码长度不能少于6位")
    if not code:
        return bad_request("请输入验证码")

    # 验证码校验
    vcode = fetch_one(
        "SELECT * FROM verification_codes WHERE phone = ? AND code = ? AND used = 0 ORDER BY id DESC LIMIT 1",
        (phone, code)
    )
    if not vcode:
        return bad_request("验证码错误")

    # 检查手机号是否已注册
    existing = fetch_one("SELECT user_id FROM users WHERE phone = ?", (phone,))
    if existing:
        return bad_request("该手机号已注册")

    # 创建用户
    user_id = _generate_user_id()
    password_hash = generate_password_hash(password)

    try:
        execute(
            "INSERT INTO users (user_id, phone, password_hash) VALUES (?, ?, ?)",
            (user_id, phone, password_hash)
        )
    except Exception as e:
        return server_error(f"注册失败: {str(e)}")

    # 标记验证码已使用
    execute(
        "UPDATE verification_codes SET used = 1 WHERE id = ?",
        (vcode["id"],)
    )

    # 生成 Token
    token = generate_token(user_id)

    return success({
        "userId": user_id,
        "phone": phone,
        "token": token,
    })


# ==================== 密码登录 ====================

@auth_bp.route("/api/auth/login", methods=["POST"])
def login():
    """
    密码登录。

    请求: {"phone": "13800138000", "password": "123456"}
    响应: {"code": 0, "message": "ok", "data": {"userId": "user_xxx", "token": "eyJ..."}}
    """
    data = request.get_json(silent=True) or {}
    phone = str(data.get("phone", "")).strip()
    password = str(data.get("password", "")).strip()

    if not _validate_phone(phone):
        return bad_request("请输入正确的11位手机号")
    if not password:
        return bad_request("请输入密码")

    # 查找用户
    user = fetch_one("SELECT * FROM users WHERE phone = ?", (phone,))
    if not user:
        return unauthorized("手机号或密码错误")

    # 验证密码
    if not check_password_hash(user["password_hash"], password):
        return unauthorized("手机号或密码错误")

    # 生成 Token
    token = generate_token(user["user_id"])

    return success({
        "userId": user["user_id"],
        "phone": user["phone"],
        "token": token,
    })


# ==================== 验证码登录 ====================

@auth_bp.route("/api/auth/login-by-code", methods=["POST"])
def login_by_code():
    """
    验证码登录。

    请求: {"phone": "13800138000", "code": "123456"}
    响应: {"code": 0, "message": "ok", "data": {"userId": "user_xxx", "token": "eyJ..."}}
    """
    data = request.get_json(silent=True) or {}
    phone = str(data.get("phone", "")).strip()
    code = str(data.get("code", "")).strip()

    if not _validate_phone(phone):
        return bad_request("请输入正确的11位手机号")
    if not code:
        return bad_request("请输入验证码")

    # 验证码校验
    vcode = fetch_one(
        "SELECT * FROM verification_codes WHERE phone = ? AND code = ? AND used = 0 ORDER BY id DESC LIMIT 1",
        (phone, code)
    )
    if not vcode:
        return bad_request("验证码错误")

    # 查找用户（如果不存在则自动注册）
    user = fetch_one("SELECT * FROM users WHERE phone = ?", (phone,))
    if not user:
        # 自动注册
        user_id = _generate_user_id()
        password_hash = generate_password_hash(secrets.token_hex(8))  # 随机密码
        execute(
            "INSERT INTO users (user_id, phone, password_hash) VALUES (?, ?, ?)",
            (user_id, phone, password_hash)
        )
        user = fetch_one("SELECT * FROM users WHERE user_id = ?", (user_id,))

    # 标记验证码已使用
    execute(
        "UPDATE verification_codes SET used = 1 WHERE id = ?",
        (vcode["id"],)
    )

    # 生成 Token
    token = generate_token(user["user_id"])

    return success({
        "userId": user["user_id"],
        "phone": user["phone"],
        "token": token,
    })


# ==================== 获取用户信息 ====================

@auth_bp.route("/api/auth/profile", methods=["GET"])
@require_auth()
def get_profile():
    """
    获取当前用户信息（需要认证）。

    响应: {"code": 0, "data": {"userId", "phone", "nickname", "avatarUrl", "gender"}}
    """
    user = fetch_one(
        "SELECT user_id, phone, nickname, avatar_url, gender FROM users WHERE user_id = ?",
        (g.user_id,)
    )
    if not user:
        return unauthorized("用户不存在")

    return success({
        "userId": user["user_id"],
        "phone": user["phone"],
        "nickname": user["nickname"],
        "avatarUrl": user["avatar_url"],
        "gender": user["gender"],
    })


# ==================== 更新用户信息 ====================

@auth_bp.route("/api/auth/profile", methods=["PUT"])
@require_auth()
def update_profile():
    """
    更新用户信息（需要认证）。

    请求: {"nickname": "新昵称", "gender": "male"}
    响应: {"code": 0, "data": {"success": true}}
    """
    data = request.get_json(silent=True) or {}

    nickname = data.get("nickname")
    gender = data.get("gender")

    if nickname is not None:
        nickname = str(nickname).strip()
        if len(nickname) > 20:
            return bad_request("昵称不能超过20个字符")
        execute(
            "UPDATE users SET nickname = ? WHERE user_id = ?",
            (nickname, g.user_id)
        )

    if gender is not None:
        if gender not in ("male", "female", "unknown"):
            return bad_request("性别值无效")
        execute(
            "UPDATE users SET gender = ? WHERE user_id = ?",
            (gender, g.user_id)
        )

    return success({"success": True})
