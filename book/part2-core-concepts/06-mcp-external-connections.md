# Chapter 6: MCP (Model Context Protocol) - External Connections

## Understanding MCP

MCP (Model Context Protocol) is Claude Code's system for connecting to external services, APIs, databases, and other tools to extend its capabilities beyond your local development environment. MCP allows Claude Code to access external data sources, services, and tools, making it a powerful bridge between your local development and the broader ecosystem of services your workflow depends on.

### What is MCP?

MCP enables Claude Code to:
1. **Connect to External Services**: Databases, APIs, cloud services, issue trackers
2. **Access External Data**: Production data, external documentation, third-party services
3. **Execute External Tools**: Specialized command-line tools, external APIs, cloud services
4. **Integrate with Existing Infrastructure**: Your company's internal tools and services

MCP works by running specialized servers that communicate with Claude Code using standardized protocols, exposing external services as tools that Claude can use during conversations.

### Real-World Example: Production Database Integration

Consider a development team that needs to understand their production database schema while developing new features. Instead of manually querying the database or maintaining separate documentation, they use MCP to connect Claude Code directly to their database, allowing Claude to access schema information in real-time.

## MCP Server Types

### 1. Stdio Servers
- **Purpose**: For local process execution
- **Use Cases**: Local tools, custom scripts, NPM-packaged servers
- **Communication**: Standard input/output streams
- **Example**: File system access, local development tools

### 2. HTTP Servers
- **Purpose**: For RESTful API communication
- **Use Cases**: Web APIs, HTTP-based services
- **Communication**: HTTP requests/responses
- **Example**: External APIs, web services

### 3. WebSocket Servers
- **Purpose**: For real-time bidirectional communication
- **Use Cases**: Streaming data, real-time notifications, persistent connections
- **Communication**: WebSocket protocol
- **Example**: Live data feeds, real-time monitoring

### 4. SSE (Server-Sent Events) Servers
- **Purpose**: For hosted solutions and OAuth flows
- **Use Cases**: OAuth authentication, hosted services
- **Communication**: Server-sent events
- **Example**: OAuth providers, hosted APIs

## MCP Configuration

### Basic Configuration Structure

MCP servers are configured using JSON files that define how Claude Code should connect to external services:

```json
{
  "mcpServers": {
    "server-name": {
      "command": "node",
      "args": ["${CLAUDE_PLUGIN_ROOT}/servers/server.js"],
      "env": {
        "API_KEY": "${API_KEY}"
      }
    }
  }
}
```

### Configuration File Locations

MCP servers can be configured in two ways:

1. **Inline in plugin.json**:
```json
{
  "name": "my-plugin",
  "version": "1.0.0",
  "mcpServers": {
    "plugin-api": {
      "command": "node",
      "args": ["${CLAUDE_PLUGIN_ROOT}/servers/api-server.js"]
    }
  }
}
```

2. **In dedicated .mcp.json file**:
```json
{
  "database-tools": {
    "command": "${CLAUDE_PLUGIN_ROOT}/servers/db-server",
    "args": ["--config", "${CLAUDE_PLUGIN_ROOT}/config.json"],
    "env": {
      "DB_URL": "${DB_URL}"
    }
  }
}
```

## Creating MCP Integrations

### Step 1: Define Your Integration Needs

Before creating an MCP integration, identify what external service you need to connect to and what functionality you want to expose. For example:

- **Database Access**: Query schema, get sample data, validate queries
- **API Integration**: Access external services, fetch data, trigger actions
- **Issue Tracker**: Get ticket information, update status, create tickets
- **Monitoring Tools**: Get system metrics, alert information, performance data

### Step 2: Choose the Right Server Type

Select the appropriate server type based on your external service:

- **Stdio**: For local tools and processes
- **HTTP**: For REST APIs and web services
- **WebSocket**: For real-time data and streaming
- **SSE**: For OAuth flows and hosted services

### Step 3: Configure Authentication

MCP integrations often require authentication. Use environment variables to securely pass credentials:

```json
{
  "my-api": {
    "command": "node",
    "args": ["${CLAUDE_PLUGIN_ROOT}/api-server.js"],
    "env": {
      "API_KEY": "${API_KEY}",
      "API_SECRET": "${API_SECRET}"
    }
  }
}
```

### Step 4: Test Your Configuration

Before using your MCP integration, ensure it's properly configured and authenticated.

## Real-World Example: GitHub Integration

Let's explore how a development team might use MCP to integrate with GitHub:

### Scenario: DevTeam's GitHub Integration

DevTeam wants Claude Code to be able to access GitHub information to help with code reviews, pull request management, and issue tracking.

**.mcp.json:**
```json
{
  "github-integration": {
    "type": "http",
    "url": "https://api.github.com",
    "headers": {
      "Authorization": "Bearer ${GITHUB_TOKEN}",
      "Accept": "application/vnd.github.v3+json"
    }
  }
}
```

This configuration allows Claude Code to:
- Fetch pull request information
- Get issue details
- Access repository metadata
- Check code review status

**Usage in Claude Code:**
```
Get information about pull request #123 from GitHub.
```

Claude Code uses the MCP integration to call the GitHub API and return the requested information.

## Security Best Practices

### 1. Environment Variables for Credentials

Never hardcode sensitive information in configuration files:

**Good:**
```json
"env": {
  "API_KEY": "${API_KEY}"
}
```

**Avoid:**
```json
"env": {
  "API_KEY": "actual-api-key-here"
}
```

### 2. Minimal Permissions

Follow the principle of least privilege when setting up MCP integrations:
- Grant only the minimum permissions required
- Use specific API tokens with limited scope
- Regularly review and rotate credentials

### 3. Secure Configuration

- Store configuration files in secure locations
- Use appropriate file permissions
- Document required environment variables clearly
- Never commit credentials to version control

## Advanced MCP Features

### Multiple Tool Exposition

A single MCP server can expose multiple related tools:

```json
{
  "database": {
    "command": "python",
    "args": ["-m", "mcp_server_db"],
    "env": {
      "DATABASE_URL": "${DATABASE_URL}"
    }
  }
}
```

This server might expose tools like:
- `mcp__database__query_schema`
- `mcp__database__execute_query`
- `mcp__database__get_table_info`

### Environment Variable Expansion

MCP supports environment variable expansion using the `${VARIABLE_NAME}` syntax:

```json
{
  "server": {
    "command": "node",
    "args": [
      "${CLAUDE_PLUGIN_ROOT}/server.js",
      "--port",
      "${PORT:-8080}"
    ],
    "env": {
      "ROOT_PATH": "${CLAUDE_PLUGIN_ROOT}"
    }
  }
}
```

### Authentication Patterns

MCP supports various authentication patterns:

**Token-based:**
```json
"headers": {
  "Authorization": "Bearer ${API_TOKEN}"
}
```

**API Key:**
```json
"headers": {
  "X-API-Key": "${API_KEY}"
}
```

**OAuth:**
```json
"type": "sse",
"url": "https://oauth-provider.com/auth"
```

## MCP in Real-World Workflows

### Continuous Integration Enhancement

A company might use MCP to connect Claude Code to their CI/CD pipeline:
- Get build status information
- Trigger builds and deployments
- Access test results and coverage data
- Monitor deployment metrics

### Data-Driven Development

Teams can use MCP to connect to their data infrastructure:
- Access production database schemas
- Query data for analysis
- Validate data transformations
- Monitor data quality metrics

### External Service Integration

MCP enables integration with various external services:
- Cloud platforms (AWS, GCP, Azure)
- Monitoring and alerting systems
- Communication tools (Slack, Teams)
- Documentation platforms (Confluence, Notion)

## Troubleshooting MCP

### Connection Issues
- Verify environment variables are set
- Check network connectivity to external services
- Ensure authentication credentials are correct
- Confirm server configuration is valid

### Permission Problems
- Verify API tokens have required scopes
- Check that the service account has necessary permissions
- Review rate limits and quotas
- Ensure firewall rules allow connections

### Configuration Validation
- Use MCP validation tools if available
- Test connections with external service directly
- Check logs for error messages
- Verify environment variable names match documentation

## Next Steps

Now that you understand MCP and how to connect Claude Code to external services, you're ready to learn how all three concepts - skills, subagents, and MCP - work together in the integration architecture. While skills provide knowledge, subagents provide specialized expertise, and MCP provides external connections, the real power comes from combining these concepts to create sophisticated automation systems.

In the next chapter, we'll explore how these three components work together in a layered architecture to create powerful, integrated development workflows.