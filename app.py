from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = Path(__file__).resolve().parent / 'static'

try:
    from flask import Flask, send_from_directory
except ImportError:
    Flask = None

if Flask:
    app = Flask(__name__, static_folder=str(ROOT), static_url_path='/static')

    @app.get('/')
    def home():
        return send_from_directory(ROOT, 'index.html')

    @app.get('/<path:name>')
    def asset(name):
        return send_from_directory(ROOT, name)

if __name__ == '__main__':
    print('AlgoVerse: http://127.0.0.1:5000')
    if Flask:
        app.run(host='127.0.0.1', port=5000, debug=False)
    else:
        class Handler(SimpleHTTPRequestHandler):
            def __init__(self, *args, **kwargs):
                super().__init__(*args, directory=str(ROOT), **kwargs)
        ThreadingHTTPServer(('127.0.0.1', 5000), Handler).serve_forever()
