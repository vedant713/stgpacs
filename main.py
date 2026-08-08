"""
STG Pacs — Python development server.
Serves files from the stgpacs/ directory.
Run:  python main.py
"""
import http.server
import socketserver
import os
import sys

PORT = 8000
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
STGPACS_DIR = os.path.join(BASE_DIR, 'stgpacs')
SERVE_DIR = STGPACS_DIR if os.path.isdir(STGPACS_DIR) else BASE_DIR


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=SERVE_DIR, **kwargs)

    def log_message(self, fmt, *args):  # type: ignore[override]
        print(f"  {self.address_string()} — {fmt % args}")


def main() -> None:
    """Start the STG Pacs development server."""
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"\n  ✦  STG Pacs server running at  http://localhost:{PORT}/")
        print(f"     Serving from: {SERVE_DIR}")
        print("     Press Ctrl+C to stop.\n")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n  Server stopped.")
            sys.exit(0)


if __name__ == "__main__":
    main()
