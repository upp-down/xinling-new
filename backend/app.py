"""
心聆 - Flask 应用入口
"""
from flask import Flask, jsonify
from flask_cors import CORS

from config import config


def create_app() -> Flask:
    """创建并配置 Flask 应用"""
    app = Flask(__name__)
    CORS(app)

    # 注册路由蓝图（后续添加）
    # from routes.auth import auth_bp
    # from routes.chat import chat_bp
    # from routes.music import music_bp
    # app.register_blueprint(auth_bp)
    # app.register_blueprint(chat_bp)
    # app.register_blueprint(music_bp)

    @app.route("/api/health")
    def health_check():
        return jsonify({"code": 0, "message": "ok", "data": {"status": "running"}})

    return app


if __name__ == "__main__":
    app = create_app()
    print(f"心聆后端服务启动: http://{config.host}:{config.port}")
    app.run(host=config.host, port=config.port, debug=True)
