import asyncio
import os

from mcp import ClientSession
from mcp.client.sse import sse_client

MCP_URL = os.getenv("MCP_URL", "http://127.0.0.1:8080/sse")


async def main() -> None:
    async with sse_client(MCP_URL) as (read, write):
        async with ClientSession(read, write) as session:
            await session.initialize()
            tools = await session.list_tools()
            print("Tools:", [tool.name for tool in tools.tools])

            result = await session.call_tool("add_numbers", {"a": 10, "b": 32})
            print("add_numbers result:", result)


if __name__ == "__main__":
    asyncio.run(main())
