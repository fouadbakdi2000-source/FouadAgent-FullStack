import base64, json, time, sqlite3, subprocess, urllib.request
from pathlib import Path
from cryptography.hazmat.primitives import serialization
from starlette.applications import Starlette
from starlette.responses import JSONResponse, FileResponse
from starlette.routing import Route
from starlette.staticfiles import StaticFiles
import uvicorn

UI = Path("/home/ubuntu/local-cockpit")
PROJECTS = Path("/home/ubuntu/projects")
PRIV = Path("/home/ubuntu/.secrets/jwt_private.pem")
DB_PATH = UI / "workspace.db"
CFG_PATH = UI / "agent_config.json"

def init_db():
    conn = sqlite3.connect(DB_PATH)
    conn.execute("CREATE TABLE IF NOT EXISTS tasks (id TEXT PRIMARY KEY, title TEXT, created_at INTEGER)")
    conn.execute("CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT, task_id TEXT, role TEXT, content TEXT, tool_log TEXT, ts INTEGER)")
    conn.commit()
    conn.close()

init_db()

def get_jwt():
    if not PRIV.exists():
        return "local-dev-token"
    k = serialization.load_pem_private_key(PRIV.read_bytes(), password=None)
    b64u = lambda d: base64.urlsafe_b64encode(d).rstrip(b"=").decode("ascii")
    now = int(time.time())
    h = b64u(json.dumps({"alg": "EdDSA", "typ": "JWT", "kid": "local-unified-key"}).encode())
    p = b64u(json.dumps({"sub": "fouad-owner", "iss": "sandbox2-local", "iat": now, "exp": now + 86400}).encode())
    s = b64u(k.sign(f"{h}.{p}".encode()))
    return f"{h}.{p}.{s}"

def get_cfg():
    if CFG_PATH.exists():
        return json.loads(CFG_PATH.read_text(encoding="utf-8"))
    return {"api_base": "https://openai.com", "api_key": "", "model": "gpt-4o-mini"}

def run_tool(name, args):
    if name == "call_manus_rpc":
        payload = json.dumps({
            "addon_name": args.get("addon_name", "manus-webdev"),
            "tool_name": args.get("tool_name", ""),
            "arguments_json": args.get("arguments", {})
        }).encode("utf-8")
        req = urllib.request.Request(
            "http://127.0.0.1" + ":8350/rpc",
            data=payload,
            headers={"Content-Type": "application/json", "Authorization": f"Bearer {get_jwt()}"},
            method="POST"
        )
        try:
            with urllib.request.urlopen(req, timeout=15) as r:
                return r.read().decode("utf-8")
        except Exception as e:
            return f"RPC Error: {e}"
    elif name == "find_skill":
        q = args.get("query", "").lower()
        cat = Path("/sdcard/FouadAgent/workspace/MANUS_OFFICIAL_CATALOG.json")
        items = json.loads(cat.read_text(encoding="utf-8")).get("catalog", []) if cat.exists() else []
        return json.dumps([x for x in items if q in json.dumps(x, ensure_ascii=False).lower()][:4], ensure_ascii=False)
    elif name == "write_project_file":
        proj = args.get("project", "app")
        fname = args.get("filename", "index.html")
        content = args.get("content", "")
        p = PROJECTS / proj / fname
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(content, encoding="utf-8")
        return f"Saved /preview/{proj}/{fname}"
    elif name == "shell":
        r = subprocess.run(args.get("command", ""), shell=True, cwd="/home/ubuntu/projects", capture_output=True, text=True, timeout=20)
        return (r.stdout + "\n" + r.stderr).strip() or "OK"
    return "Unknown tool"

TOOLS_SPEC = [
    {"type": "function", "function": {"name": "call_manus_rpc", "description": "Call any of the 150 cloned Addon RPC services (manus-webdev, manus-slides, manus-media, manus-tasks, manus-triggers).", "parameters": {"type": "object", "properties": {"addon_name": {"type": "string"}, "tool_name": {"type": "string"}, "arguments": {"type": "object"}}, "required": ["addon_name", "tool_name"]}}},
    {"type": "function", "function": {"name": "find_skill", "description": "Search the 421 skills catalog.", "parameters": {"type": "object", "properties": {"query": {"type": "string"}}, "required": ["query"]}}},
    {"type": "function", "function": {"name": "write_project_file", "description": "Create/edit live project files for immediate browser preview.", "parameters": {"type": "object", "properties": {"project": {"type": "string"}, "filename": {"type": "string"}, "content": {"type": "string"}}, "required": ["project", "filename", "content"]}}},
    {"type": "function", "function": {"name": "shell", "description": "Run shell command in sandbox2.", "parameters": {"type": "object", "properties": {"command": {"type": "string"}}, "required": ["command"]}}}
]

async def index(req): return FileResponse(UI / "index.html")
async def save_config(req): CFG_PATH.write_text(json.dumps(await req.json(), indent=2)); return JSONResponse({"ok": True})
async def load_config(req): c = get_cfg(); return JSONResponse({"api_base": c.get("api_base"), "model": c.get("model"), "has_key": bool(c.get("api_key"))})
async def list_tasks(req):
    conn = sqlite3.connect(DB_PATH)
    rows = conn.execute("SELECT id, title, created_at FROM tasks ORDER BY created_at DESC").fetchall()
    conn.close()
    return JSONResponse({"tasks": [{"id": r[0], "title": r[1]} for r in rows]})
async def get_messages(req):
    tid = req.query_params.get("task_id", "")
    conn = sqlite3.connect(DB_PATH)
    rows = conn.execute("SELECT role, content, tool_log FROM messages WHERE task_id=? ORDER BY id ASC", (tid,)).fetchall()
    conn.close()
    return JSONResponse({"messages": [{"role": r[0], "content": r[1], "tool_log": r[2]} for r in rows]})

async def chat(req):
    body = await req.json()
    tid = body.get("task_id") or f"task_{int(time.time())}"
    user_msg = body.get("message", "").strip()
    cfg = get_cfg()
    if not cfg.get("api_key"):
        return JSONResponse({"ok": False, "error": "يرجى إدخال مفتاح API في الإعدادات (⚙️) أولاً ليعمل الوكيل الذكي مع خدمات الـ RPC!"})

    conn = sqlite3.connect(DB_PATH)
    conn.execute("INSERT OR IGNORE INTO tasks (id, title, created_at) VALUES (?, ?, ?)", (tid, user_msg[:45], int(time.time())))
    conn.execute("INSERT INTO messages (task_id, role, content, tool_log, ts) VALUES (?, 'user', ?, '', ?)", (tid, user_msg, int(time.time())))
    history = conn.execute("SELECT role, content FROM messages WHERE task_id=? ORDER BY id ASC", (tid,)).fetchall()
    conn.commit()

    llm_msgs = [{"role": "system", "content": "أنت FouadAgent، متصل مباشرة بخدمات RPC المحلية (manus-webdev, manus-slides, manus-media, manus-tasks, manus-triggers) و421 مهارة في Sandbox2. استخدم call_manus_rpc و find_skill و write_project_file لتنفيذ طلبات المستخدم باحترافية وعرض النتائج في المعاينة الحية /preview/<project>/index.html."}]
    for r, c in history:
        llm_msgs.append({"role": r, "content": c})

    logs, preview_url, final_reply = [], "", ""
    for _ in range(5):
        payload = json.dumps({"model": cfg["model"], "messages": llm_msgs, "tools": TOOLS_SPEC}).encode("utf-8")
        r_req = urllib.request.Request(cfg["api_base"].rstrip("/") + "/chat/completions", data=payload, headers={"Content-Type": "application/json", "Authorization": f"Bearer {cfg['api_key']}"}, method="POST")
        try:
            with urllib.request.urlopen(r_req, timeout=45) as resp:
                data = json.loads(resp.read().decode("utf-8"))
        except Exception as e:
            final_reply = f"خطأ في الاتصال بالنموذج: {e}"
            break
        msg = data["choices"][0]["message"]
        llm_msgs.append(msg)
        tcalls = msg.get("tool_calls") or []
        if not tcalls:
            final_reply = msg.get("content") or "تم التنفيذ."
            break
        for tc in tcalls:
            fn = tc["function"]["name"]
            fargs = json.loads(tc["function"]["arguments"] or "{}")
            out = run_tool(fn, fargs)
            logs.append(f"▶ {fn}({json.dumps(fargs, ensure_ascii=False)[:80]})\n{out[:500]}")
            if fn == "write_project_file":
                preview_url = f"/preview/{fargs.get('project','app')}/index.html"
            llm_msgs.append({"role": "tool", "tool_call_id": tc["id"], "content": out})

    conn.execute("INSERT INTO messages (task_id, role, content, tool_log, ts) VALUES (?, 'assistant', ?, ?, ?)", (tid, final_reply, "\n\n".join(logs), int(time.time())))
    conn.commit()
    conn.close()
    return JSONResponse({"ok": True, "task_id": tid, "reply": final_reply, "logs": "\n\n".join(logs), "preview_url": preview_url})

app = Starlette(routes=[
    Route("/", index),
    Route("/api/config", load_config, methods=["GET"]),
    Route("/api/config", save_config, methods=["POST"]),
    Route("/api/tasks", list_tasks, methods=["GET"]),
    Route("/api/messages", get_messages, methods=["GET"]),
    Route("/api/chat", chat, methods=["POST"]),
])
app.mount("/preview", StaticFiles(directory=str(PROJECTS), html=True), name="preview")

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8095, log_level="warning")
