from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from pathlib import Path
import webbrowser
handler = partial(SimpleHTTPRequestHandler, directory=str(Path(__file__).resolve().parent / "web-mobile"))
ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
    url = "http://127.0.0.1:%d/" % server.server_port
    print(url, flush=True)
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
