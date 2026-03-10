import os
from fastmcp import FastMCP

mcp = FastMCP("demo-tools")


@mcp.tool()
def add_numbers(a: float, b: float) -> float:
    """Add two numbers and return the sum."""
    return a + b


@mcp.tool()
def get_status(service: str) -> str:
    """Return a mock health status for a service name."""
    return f"Service '{service}' is healthy"


if __name__ == "__main__":
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", "8080"))
    mcp.run(transport="sse", host=host, port=port)
