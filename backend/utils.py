"""
心聆 - 通用工具函数
"""
from __future__ import annotations

from flask import jsonify


def make_response(code: int = 0, message: str = "ok", data=None, http_status: int = 200):
    """
    统一响应格式。

    参数:
        code: 业务码（0=成功, 1001=参数错误, 1002=未找到, 1003=未授权, 1004=服务器错误）
        message: 提示信息
        data: 响应数据
        http_status: HTTP 状态码

    返回:
        Flask Response 对象
    """
    resp = jsonify({
        "code": code,
        "message": message,
        "data": data,
    })
    resp.status_code = http_status
    return resp


def success(data=None, message: str = "ok"):
    """成功响应"""
    return make_response(code=0, message=message, data=data)


def error(code: int, message: str, http_status: int = 400):
    """错误响应"""
    return make_response(code=code, message=message, data=None, http_status=http_status)


def bad_request(message: str = "参数错误"):
    """参数错误 (1001)"""
    return error(1001, message, 400)


def not_found(message: str = "资源不存在"):
    """未找到 (1002)"""
    return error(1002, message, 404)


def unauthorized(message: str = "未授权"):
    """未授权 (1003)"""
    return error(1003, message, 401)


def server_error(message: str = "服务器内部错误"):
    """服务器错误 (1004)"""
    return error(1004, message, 500)
