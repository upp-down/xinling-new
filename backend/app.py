"""
心聆 - Flask 应用入口

启动方式:
    conda activate xinglin
    python app.py
"""
from flask import Flask, jsonify
from flask_cors import CORS

from config import config
from database import set_db_path, init_db, close_connection
from routes import register_routes


def create_app() -> Flask:
    """创建并配置 Flask 应用"""
    app = Flask(__name__)
    CORS(app)

    # 初始化数据库
    set_db_path(str(config.database_path))
    init_db()
    print(f"[DB] 数据库已初始化: {config.database_path}")

    # 注册路由
    register_routes(app)
    print("[Routes] 路由已注册")

    # 健康检查
    @app.route("/api/health")
    def health_check():
        return jsonify({"code": 0, "message": "ok", "data": {"status": "running"}})

    # 请求结束时关闭数据库连接
    @app.teardown_appcontext
    def teardown_db(exception=None):
        close_connection()

    return app


if __name__ == "__main__":
    app = create_app()
    print(f"\n{'='*50}")
    print(f"  心聆后端服务启动")
    print(f"  地址: http://{config.host}:{config.port}")
    print(f"  数据库: {config.database_path}")
    print(f"{'='*50}\n")
    app.run(host=config.host, port=config.port, debug=True)
