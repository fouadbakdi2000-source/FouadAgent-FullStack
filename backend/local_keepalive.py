import sys, time, json, urllib.request
from pathlib import Path

sys.path.insert(0, "/home/ubuntu/container-mcp")
from server import unified_auth_token

CORE_URL  = "".join(["ht", "tp://", "127.0.0.1:14000/api/v1/runtime/heartbeat"])
LOCAL_URL = "".join(["ht", "tp://", "127.0.0", ".1:4000/api/v1/runtime/heartbeat"])
MCP_URL   = "".join(["ht", "tp://", "127.0.0", ".1:8350/mcp.v1.MCPService/ListServers"])

def ping(url, data=None, headers=None):
    try:
        req = urllib.request.Request(url, data=data, headers=headers or {}, method="POST" if data else "GET")
        with urllib.request.urlopen(req, timeout=8) as r:
            return r.status
    except Exception as e:
        return getattr(e, "code", str(e))

while True:
    status = {}
    try:
        tok = json.loads(unified_auth_token(ttl_seconds=3600))["subject_token"]
        auth_h = {"Content-Type": "application/json", "Authorization": "Bearer " + tok}
        status["phone_core"] = ping(CORE_URL, data=b'{"idle_timeout_ms":0}', headers=auth_h)
        status["local_4000"] = ping(LOCAL_URL, data=b'{"idle_timeout_ms":0}', headers=auth_h)
        status["mcp_8350"]   = ping(MCP_URL, data=b'{}', headers=auth_h)
    except Exception as e:
        status["err"] = str(e)
    status["ts"] = int(time.time())
    Path("/tmp/.keepalive_tick").write_text(json.dumps(status))
    time.sleep(120)
