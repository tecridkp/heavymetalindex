import http.server,pathlib,urllib.parse
ROOT=pathlib.Path(__file__).resolve().parents[3]
PREVIEW=ROOT/'data/design/pp-image-gaps-1/preview'
class Handler(http.server.SimpleHTTPRequestHandler):
 def translate_path(self,path):
  route=urllib.parse.unquote(urllib.parse.urlparse(path).path)
  base=ROOT/'quartz' if route.startswith('/static/') else PREVIEW
  p=(base/route.lstrip('/')).resolve()
  if not p.is_relative_to(base):return str(base/'not-found')
  return str(p)
 def log_message(self,*args):pass
http.server.ThreadingHTTPServer(('127.0.0.1',8779),Handler).serve_forever()
