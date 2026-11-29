#!/usr/bin/env python3
import http.server, socketserver, sys
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 5173
class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()
with socketserver.TCPServer(('', PORT), Handler) as server:
    print(f'Serving at http://localhost:{PORT}')
    server.serve_forever()
