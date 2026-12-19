# FouadAgent Full-Stack Workspace & RPC Platform
- `index.html`: Split-screen AI Agent Workspace UI (Chat + Live Computer Preview + Logs).
- `backend/agent_platform.py`: Starlette backend with SQLite persistence, Kilo Gateway LLM loop, and tool execution.
- `backend/rpc_bridge_8350.py`: Local JSON-RPC 2.0 bridge for 150 addon services.
- `backend/mcp_server.py`: Core MCP server (`Port 8766`).
- `catalogs/ALL_CONTAINER_RPC_CATALOG.json`: 150 RPC methods across 26 modules.
- `catalogs/MANUS_OFFICIAL_CATALOG.json`: 421 indexed skills.
