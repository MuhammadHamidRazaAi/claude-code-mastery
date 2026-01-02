# Claude Code Mastery

Welcome to Claude Code, an agentic terminal tool that helps you code faster by understanding your codebase and executing tasks through natural language commands.

## Getting Started

To begin using Claude Code, simply navigate to your project directory and run:

```
claude
```

This will start a Claude Code session where you can interact with Claude about your codebase.

## Essential Commands

### Session Management
- `/help` - Show all available commands
- `/exit` - Exit Claude Code
- `/clear` - Clear conversation history
- `/status` - Show current status and connectivity

### Code Interaction
- `/init` - Initialize Claude with project context
- `/memory` - Edit project instructions in CLAUDE.md
- `/review` - Request code review
- `/security-review` - Perform security audit
- `/todos` - List TODO items in the project

### System Management
- `/doctor` - Run health check
- `/config` - Configure settings
- `/mcp` - Manage MCP server connections
- `/model` - Switch AI models
- `/permissions` - Manage tool permissions

## Understanding Claude Code Components

### Skills
Skills are reusable knowledge pieces stored in markdown files that guide Claude's behavior. They contain:
- YAML frontmatter with metadata
- Instructions and guidelines
- Best practices and standards
- Examples and references

### Subagents
Subagents are specialized AI agents Claude can spawn for specific tasks:
- Code exploration and analysis
- Planning and architecture design
- Research and information gathering
- Specialized domain expertise

### MCP (Model Context Protocol)
MCP allows Claude Code to connect to external services:
- APIs and web services
- Databases and file systems
- Development tools and platforms
- Custom integrations

## Best Practices

1. Always use `/init` when starting in a new project to provide proper context
2. Maintain your CLAUDE.md file with project-specific instructions
3. Use `/review` and `/security-review` before committing changes
4. Run `/doctor` if you encounter any issues
5. Use `/permissions` to manage what tools Claude can access

## Troubleshooting

If you encounter issues:
1. Run `/doctor` to diagnose problems
2. Check `/status` for connectivity and configuration
3. Use `/config` to adjust settings
4. Consult `/help` for command usage

## Next Steps

Explore the Claude Code Mastery book in the `book/` directory to learn advanced techniques for using skills, subagents, and MCP to enhance your development workflow.