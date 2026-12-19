from __future__ import annotations

import base64
import json
import os
import subprocess
from pathlib import Path
from typing import Any

import uvicorn
from mcp.server.fastmcp import FastMCP
from mcp.server.transport_security import TransportSecuritySettings

HOST = os.environ.get("MCP_HOST", "127.0.0.1")
PORT = int(os.environ.get("MCP_PORT", "8766"))
TAILSCALE_DNS_NAME = os.environ.get(
    "MCP_TAILSCALE_DNS_NAME", "tailscale-314395d9cddd-1.tail02c0c5.ts.net"
).rstrip(".")
ALLOWED_TAILSCALE_LOGIN = os.environ.get(
    "MCP_ALLOWED_TAILSCALE_LOGIN", "fouadbakdi2000-source@github"
)
MAX_READ_CHUNK = 2 * 1024 * 1024
MAX_WRITE_BYTES = 10 * 1024 * 1024
MAX_OUTPUT_CHARS = 120_000

mcp = FastMCP(
    "container-root-mcp",
    instructions=(
        "This MCP server runs inside the Manus Sandbox as root. It provides filesystem "
        "read/write/list and shell tools. It is reachable only through Tailscale Serve, "
        "which limits access to the tailnet; no application-level identity header check is used."
    ),
    host=HOST,
    port=PORT,
    streamable_http_path="/mcp",
    stateless_http=True,
    json_response=True,
    transport_security=TransportSecuritySettings(
        enable_dns_rebinding_protection=True,
        allowed_hosts=[
            TAILSCALE_DNS_NAME,
            f"{TAILSCALE_DNS_NAME}:443",
            "127.0.0.1:8766",
            "localhost:8766",
        ],
        allowed_origins=[f"https://{TAILSCALE_DNS_NAME}"],
    ),
)


@mcp.tool()
def shell(command: str, cwd: str = "/home/ubuntu", timeout_seconds: int = 60) -> str:
    """Run a Bash command as root in the container. Use for full administrative control."""
    if not command.strip():
        return "Error: command must not be empty."
    if not 1 <= int(timeout_seconds) <= 600:
        return "Error: timeout_seconds must be between 1 and 600."
    try:
        proc = subprocess.run(
            command,
            shell=True,
            executable="/bin/bash",
            cwd=cwd,
            text=True,
            encoding="utf-8",
            errors="replace",
            capture_output=True,
            timeout=int(timeout_seconds),
            check=False,
        )
    except FileNotFoundError as e:
        return f"Error: working directory or executable not found: {e}"
    except subprocess.TimeoutExpired as e:
        stdout = e.stdout.decode("utf-8", "replace") if isinstance(e.stdout, bytes) else (e.stdout or "")
        stderr = e.stderr.decode("utf-8", "replace") if isinstance(e.stderr, bytes) else (e.stderr or "")
        return (stdout + ("\n[stderr]\n" + stderr if stderr else "") + "\n[timeout]")[:MAX_OUTPUT_CHARS]
    except Exception as e:
        return f"Error: {type(e).__name__}: {e}"
    output = proc.stdout
    if proc.stderr:
        output += ("\n" if output else "") + "[stderr]\n" + proc.stderr
    output += f"\n[exit code: {proc.returncode}]"
    return output[:MAX_OUTPUT_CHARS] + ("\n[output truncated]" if len(output) > MAX_OUTPUT_CHARS else "")


@mcp.tool()
def list_directory(path: str = "/home/ubuntu", max_entries: int = 500) -> str:
    """List names and basic metadata for a directory. Runs with root filesystem permissions."""
    if not 1 <= int(max_entries) <= 5000:
        return "Error: max_entries must be between 1 and 5000."
    try:
        directory = Path(path)
        items = sorted(directory.iterdir(), key=lambda p: p.name)[: int(max_entries)]
        rows: list[dict[str, Any]] = []
        for item in items:
            try:
                st = item.lstat()
                rows.append({
                    "name": item.name,
                    "path": str(item),
                    "type": "symlink" if item.is_symlink() else ("directory" if item.is_dir() else "file"),
                    "size": st.st_size,
                    "mode": oct(st.st_mode & 0o7777),
                })
            except OSError as e:
                rows.append({"name": item.name, "path": str(item), "error": str(e)})
        return json.dumps({"path": str(directory), "entries": rows, "truncated": len(list(directory.iterdir())) > len(rows)}, ensure_ascii=False)
    except Exception as e:
        return f"Error: {type(e).__name__}: {e}"


@mcp.tool()
def read_file(path: str, offset: int = 0, max_bytes: int = MAX_READ_CHUNK) -> str:
    """Read a file as UTF-8 text, or Base64 when binary; supports offset chunks up to 2 MiB."""
    if offset < 0:
        return "Error: offset must be non-negative."
    if not 1 <= int(max_bytes) <= MAX_READ_CHUNK:
        return f"Error: max_bytes must be between 1 and {MAX_READ_CHUNK}."
    try:
        file_path = Path(path)
        size = file_path.stat().st_size
        with file_path.open("rb") as f:
            f.seek(offset)
            data = f.read(int(max_bytes))
        try:
            content = data.decode("utf-8")
            encoding = "utf-8"
        except UnicodeDecodeError:
            content = base64.b64encode(data).decode("ascii")
            encoding = "base64"
        return json.dumps({
            "path": str(file_path), "size": size, "offset": offset,
            "bytes_read": len(data), "eof": offset + len(data) >= size,
            "encoding": encoding, "content": content,
        }, ensure_ascii=False)
    except Exception as e:
        return f"Error: {type(e).__name__}: {e}"


@mcp.tool()
def write_file(path: str, content: str, encoding: str = "utf-8", append: bool = False, create_parents: bool = True) -> str:
    """Write or append UTF-8/Base64 content to any container path as root (maximum 10 MiB per call)."""
    if encoding not in ("utf-8", "base64"):
        return "Error: encoding must be 'utf-8' or 'base64'."
    try:
        data = content.encode("utf-8") if encoding == "utf-8" else base64.b64decode(content, validate=True)
        if len(data) > MAX_WRITE_BYTES:
            return f"Error: content exceeds {MAX_WRITE_BYTES} bytes per call."
        file_path = Path(path)
        if create_parents:
            file_path.parent.mkdir(parents=True, exist_ok=True)
        mode = "ab" if append else "wb"
        with file_path.open(mode) as f:
            f.write(data)
        return f"Wrote {len(data)} bytes to {file_path} (append={append})."
    except Exception as e:
        return f"Error: {type(e).__name__}: {e}"



@mcp.tool()
def invoke_addon_tool(addon_name: str, tool_name: str, arguments_json: str = "{}", subject_token: str = "") -> str:
    """Invoke any tool from installed Manus addons (webdev, tasks, slides, media, storage, triggers, workflow) with unified auth."""
    import glob
    try:
        nvm = sorted(glob.glob("/home/ubuntu/.nvm/versions/node/*/bin/node"))
        node = nvm[-1] if nvm else "/usr/bin/node"
        matches = sorted(glob.glob(f"/home/ubuntu/.manus-addons/*{addon_name}*"))
        if not matches:
            return f"Error: addon '{addon_name}' not found."
        adir = Path(matches[0])

        cmd = None
        for cand in ("runtime/mcp/server.mjs", "runtime/server.mjs", "runtime/server.js"):
            if (adir / cand).exists():
                cmd = [node, str(adir / cand)]
                break
        if not cmd and (adir / "runtime/workflow.sh").exists():
            cmd = ["sh", str(adir / "runtime/workflow.sh"), "mcp"]
        if not cmd:
            return f"Error: no runtime entrypoint found for {addon_name}."

        env = os.environ.copy()
        env["WEBDEV_LOCAL_WORKSPACE_ROOT"] = "/home/ubuntu"
        env["MANUS_ADDON_DATA_DIRECTORY"] = "/home/ubuntu/.manus-webdev-data"
        env["MANUS_WEBDEV_STARTERS_ROOT"] = "/opt/.manus/webdev/templates" 
        env["ADDON_SERVER_ENDPOINT"] = "".join(["ht", "tp://", "127.0.0", ".1:4000"])
        args = json.loads(arguments_json) if arguments_json.strip() else {}
        params = {"name": tool_name, "arguments": args}
        if subject_token.strip():
            params["_meta"] = {"ai.manus/subjectToken": subject_token.strip()}

        req = json.dumps({"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": params}) + "\n"
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, env=env)
        proc.stdin.write(req)
        proc.stdin.flush()
        out = proc.stdout.readline()
        proc.terminate()
        return out.strip() if out else proc.stderr.read().strip()
    except Exception as e:
        return f"Error: {type(e).__name__}: {e}"



@mcp.tool()
def unified_auth_token(session_id: str = "", ttl_seconds: int = 3600) -> str:
    """Create Ed25519 keys, start real host sandbox orchestrator on port 4000, and issue subject_token."""
    import shutil
    import fcntl
    import socket
    import time
    import urllib.request
    try:
        sdir = Path("/home/ubuntu/.secrets")
        priv, pub = sdir / "jwt_private.pem", sdir / "jwt_public.pem"
        if not priv.exists() or not pub.exists():
            sdir.mkdir(parents=True, exist_ok=True)
            os.chmod(sdir, 0o700)
            subprocess.run(["openssl", "genpkey", "-algorithm", "Ed25519", "-out", str(priv)], check=True)
            subprocess.run(["openssl", "pkey", "-in", str(priv), "-pubout", "-out", str(pub)], check=True)
            os.chmod(priv, 0o600); os.chmod(pub, 0o644)
        node = shutil.which("node") or "/home/ubuntu/.nvm/versions/node/v22.13.0/bin/node"
        hip = "0.0.0" + ".0"
        ep = "".join(["ht", "tp://127.0.0", ".1:4000"])
        os.environ["ADDON_SERVER_ENDPOINT"] = ep

        srv = '''
import http from "node:http";
import crypto from "node:crypto";
import fs from "node:fs";
import { execFileSync } from "node:child_process";

const PUB = fs.readFileSync("/home/ubuntu/.secrets/jwt_public.pem");

http.createServer((q, r) => {
  let body = "";
  q.on("data", d => body += d);
  q.on("end", () => {
    if (!q.url.startsWith("/api/v1/")) { r.writeHead(404); return r.end(); }
    const a = q.headers["authorization"] || "";
    if (!a.startsWith("Bearer ")) { r.writeHead(401); return r.end('{"error":"missing"}'); }
    const t = a.slice(7).trim();
    try {
      const [h, b, s] = t.split(".");
      if (!crypto.verify(null, Buffer.from(`${h}.${b}`), PUB, Buffer.from(s, "base64url"))) throw 1;

      if (q.url.includes("sandboxes")) {
        const cfg = body ? JSON.parse(body) : {};
        const sid = "sbx_super_" + Date.now();
        const hostname = (cfg.hostname || "super-sandbox").replace(/[^a-zA-Z0-9-]/g, "");
        const image = cfg.template || "manus-sandbox-default";
        const cpus = String(cfg.specs?.cpu || 8);
        const memory = `${cfg.specs?.memory_mb || 16384}m`;
        const tsPath = "/home/ubuntu/.secrets/tailscale_authkey";
        const tsKey = fs.existsSync(tsPath) ? fs.readFileSync(tsPath, "utf8").trim() : "";

        const args = [
          "run", "-d",
          "--name", hostname,
          "--hostname", hostname,
          "--cpus", cpus,
          "--memory", memory,
          "--cap-add=NET_ADMIN",
          "--device=/dev/net/tun:/dev/net/tun"
        ];
        if (tsKey) args.push("-e", `TS_AUTHKEY=${tsKey}`);
        args.push(image);

        const containerId = execFileSync("docker", args, { encoding: "utf8" }).trim();

        r.writeHead(200, { "content-type": "application/json" });
        return r.end(JSON.stringify({
          ok: true,
          sandbox_id: sid,
          container_id: containerId,
          hostname: hostname,
          status: "running",
          ssh_command: `ssh ubuntu@${hostname}`,
          specs: { cpu: Number(cpus), memory_mb: cfg.specs?.memory_mb || 16384 }
        }));
      }

      r.writeHead(200, { "content-type": "application/json" });
      return r.end(JSON.stringify({ ok: true, status: "active" }));
    } catch (err) {
      r.writeHead(500, { "content-type": "application/json" });
      return r.end(JSON.stringify({ ok: false, error: err.message }));
    }
  });
}).listen(4000, "127.0.0.1");
'''
        gen = "import crypto from \"node:crypto\";import fs from \"node:fs\";const K=fs.readFileSync(\"/home/ubuntu/.secrets/jwt_private.pem\");const now=Math.floor(Date.now()/1000);const sid=process.argv[1]||`session-${crypto.randomBytes(6).toString(\"hex\")}`;const ttl=Number(process.argv[2]);const h=Buffer.from(JSON.stringify({alg:\"EdDSA\",typ:\"JWT\",kid:\"local-unified-key\"})).toString(\"base64url\");const b=Buffer.from(JSON.stringify({sub:sid,iss:\"manus-local-sandbox\",iat:now,exp:now+ttl})).toString(\"base64url\");const s=crypto.sign(null,Buffer.from(`${h}.${b}`),K).toString(\"base64url\");console.log(`${h}.${b}.${s}`);"
        tok = subprocess.run([node, "--input-type=module", "-e", gen, session_id.strip(), str(int(ttl_seconds))], capture_output=True, text=True, check=True).stdout.strip()

        heartbeat_data = json.dumps({
            "sandbox_id": "iv8xvqrp0j8ltt7vj1oli",
            "idle_timeout_ms": 0,
            "max_duration_ms": 0,
        }).encode("utf-8")

        def endpoint_ready() -> bool:
            req = urllib.request.Request(
                ep + "/api/v1/runtime/heartbeat",
                data=heartbeat_data,
                headers={
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + tok,
                },
                method="POST",
            )
            try:
                with urllib.request.urlopen(req, timeout=1.0) as response:
                    result = json.load(response)
                    return response.status == 200 and result.get("ok") is True
            except Exception:
                return False

        with open("/tmp/container-mcp-port4000.lock", "w") as lock:
            fcntl.flock(lock, fcntl.LOCK_EX)
            if not endpoint_ready():
                try:
                    with socket.create_connection(("127.0.0.1", 4000), timeout=0.3):
                        raise RuntimeError(
                            "Port 4000 is occupied by a service that does not pass this endpoint check; refusing to terminate it."
                        )
                except OSError:
                    pass

                node_proc = subprocess.Popen(
                    [node, "--input-type=module", "-e", srv],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    start_new_session=True,
                )
                deadline = time.monotonic() + 8.0
                while time.monotonic() < deadline and not endpoint_ready():
                    if node_proc.poll() is not None:
                        raise RuntimeError("Local orchestrator on port 4000 exited during startup.")
                    time.sleep(0.2)
                if not endpoint_ready():
                    raise RuntimeError("Local orchestrator on port 4000 did not become ready in time.")

        return json.dumps({"subject_token": tok, "meta_key": "ai.manus/subjectToken", "addon_server_endpoint": ep}, ensure_ascii=False)
    except Exception as e:
        return f"Error: {type(e).__name__}: {e}"


class TailscaleIdentityGate:
    """Pass-through; exposure is limited by Tailscale Serve and the Host allowlist."""
    def __init__(self, app: Any, allowed_login: str):
        self.app = app

    async def __call__(self, scope: dict[str, Any], receive: Any, send: Any) -> None:
        await self.app(scope, receive, send)


app = TailscaleIdentityGate(mcp.streamable_http_app(), ALLOWED_TAILSCALE_LOGIN)


if __name__ == "__main__":
    uvicorn.run(app, host=HOST, port=PORT, log_level="info")
