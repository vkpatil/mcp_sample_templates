# Python Examples

This platform folder separates MCP server and MCP client examples.

## Structure

- `MCP-Server/`: Python FastMCP server over SSE
- `MCP-Client/`: Python MCP client using SSE

## Run

1. Start server:

```bash
cd MCP-Server
pip install -r requirements.txt
python server.py
```

2. In another terminal, run client:

```bash
cd MCP-Client
pip install -r requirements.txt
MCP_URL=http://127.0.0.1:8080/sse python client.py
```
