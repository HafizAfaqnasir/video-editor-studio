"""Call one OpenMontage Studio MCP tool from the shell (Studio must be installed and signed in).
Usage: python tools/om_studio_call.py <tool|list> ['<json args>'] [timeout_s]  -> prints result (UTF-8)"""
import json,subprocess,sys,time,io
sys.stdout=io.TextIOWrapper(sys.stdout.buffer,encoding='utf-8')
EXE=r'C:\Users\USER\AppData\Local\Programs\OpenMontage Studio\OpenMontage Studio.exe'
name=sys.argv[1]; args=json.loads(sys.argv[2]) if len(sys.argv)>2 else {}; tmo=int(sys.argv[3]) if len(sys.argv)>3 else 120
msgs=[{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"claude-shell","version":"1"}}},{"jsonrpc":"2.0","method":"notifications/initialized"},
 {"jsonrpc":"2.0","id":2,"method":"tools/list"} if name=='list' else {"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":name,"arguments":args}}]
p=subprocess.Popen([EXE,'--mcp'],stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,text=True,encoding='utf-8')
for m in msgs: p.stdin.write(json.dumps(m)+'\n'); p.stdin.flush()
t0=time.time(); res=None
while time.time()-t0<tmo:
    l=p.stdout.readline()
    if not l: break
    try: j=json.loads(l)
    except: continue
    if j.get('id')==2: res=j.get('result',j.get('error')); break
p.kill()
if res is None: print('NO ANSWER'); sys.exit(1)
if name=='list':
    for t in res['tools']: print(t['name'])
else:
    for c in res.get('content',[]): print(c.get('text',json.dumps(c)))
    if res.get('isError'): print('isError'); 
    if 'structuredContent' in res and not res.get('content'): print(json.dumps(res['structuredContent'],ensure_ascii=False))
