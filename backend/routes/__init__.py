"""
心聆 - 路由注册模块

所有蓝图在此统一注册到 Flask 应用。
"""
from .auth import auth_bp


def register_routes(app):
    """注册所有路由蓝图"""
    app.register_blueprint(auth_bp)
    # 后续添加：
    # app.register_blueprint(music_bp)
    # app.register_blueprint(chat_bp)
    # app.register_blueprint(mood_bp)
    # app.register_blueprint(favorite_bp)
    # app.register_blueprint(history_bp)
    # app.register_blueprint(questionnaire_bp)
