# Claude Code Mastery

A comprehensive guide to mastering Claude Code CLI, including Skills, Subagents, and MCP (Model Context Protocol) with real-life examples.

## Overview

This repository contains a complete book and practical projects designed to help developers understand and effectively use Claude Code. Claude Code is an agentic terminal tool that understands your codebase to help you code faster by executing tasks, explaining code, and handling git workflows through natural language commands.

The book covers:

- **Skills**: Reusable knowledge pieces that guide Claude's behavior
- **Subagents**: Specialized AI agents for specific tasks
- **MCP (Model Context Protocol)**: Connecting external services and APIs
- **Integration**: How all three work together in real-world scenarios

## Real-Life Examples

Throughout this book, you'll find practical examples that mirror real-world development scenarios:

- **CI/CD Integration**: Using MCP to connect to GitHub Actions and deployment pipelines
- **Code Review Automation**: Building agents that automatically review pull requests
- **Documentation Generation**: Skills that maintain API documentation from source code
- **Database Operations**: MCP connections to production databases for schema analysis
- **Security Scanning**: Subagents that perform security audits on code changes
- **Multi-Service Architecture**: Connecting to multiple external services simultaneously

## Claude Code Commands

### Session & Conversation Commands
- `/clear`: Clears the current conversation history to start fresh
- `/compact [instructions]`: Compacts the conversation history to save tokens
- `/exit`: Exits the Claude Code REPL
- `/export [filename]`: Exports the current conversation history
- `/rename <name>`: Renames the current session
- `/resume [session]`: Resumes a previous conversation
- `/rewind`: Rewinds the conversation to a previous state

### Configuration & System Commands
- `/config`: Opens the Settings interface to configure Claude Code
- `/doctor`: Runs a health check on your Claude Code installation
- `/login` / `/logout`: Switches between or signs out of Anthropic accounts
- `/mcp`: Manages Model Context Protocol (MCP) server connections
- `/model`: Selects or changes the active AI model
- `/permissions`: View or update tool execution and file access permissions
- `/status`: Shows current status, including version, model, and connectivity

### Project & Development Commands
- `/agents`: Manages custom AI subagents for specialized project tasks
- `/init`: Analyzes your project and initializes a CLAUDE.md guide
- `/memory`: Opens and edits the CLAUDE.md memory file
- `/review`: Requests a comprehensive code review of current changes
- `/security-review`: Performs a security audit of pending changes
- `/todos`: Lists current TODO items found in the project
- `/terminal-setup`: Installs essential key bindings

### Usage & Information Commands
- `/cost`: Displays token usage and cost statistics
- `/help`: Provides a full list of all available commands
- `/release-notes`: Displays recent updates and changes to Claude Code
- `/stats`: Visualizes usage trends and session history
- `/usage`: Shows subscription plan limits and current rate limit status

## Book Structure

### Part 1: Fundamentals
1. Introduction to Claude Code - Real-world example: Setting up Claude Code in a team environment
2. Getting Started - Real-world example: Onboarding a new developer with Claude Code
3. The Interface and Commands - Real-world example: Daily workflow with Claude Code

### Part 2: Understanding the Core Concepts
4. Skills - Your Knowledge Repository - Real-world example: Creating a skill for company coding standards
5. Subagents - Specialized Experts - Real-world example: Building a code quality review agent
6. MCP (Model Context Protocol) - External Connections - Real-world example: Connecting to a production database
7. Integration Architecture - How They Work Together - Real-world example: Deploying a feature with automated checks

### Part 3: Practical Application
8. Context Management - Real-world example: Analyzing a large legacy codebase
9. Planning and Execution - Real-world example: Planning a major feature implementation
10. Testing and Debugging - Real-world example: Debugging a production issue with Claude Code

### Part 4: Hands-on Projects
11. Project 1: Basic Skill Builder - Real-world example: Creating a skill for your team's PR template
12. Project 2: Simple MCP Connector - Real-world example: Connecting Claude Code to your issue tracker
13. Project 3: Subagent Explorer - Real-world example: Using explore agent to understand a new codebase
14. Project 4: Todo CLI with Skills - Real-world example: Building a task management system for your workflow
15. Project 5: Weather MCP Assistant - Real-world example: Creating an assistant for API integration
16. Project 6: Combined Docs Helper - Real-world example: Maintaining documentation with external API data
17. Project 7: Automated Test Runner - Real-world example: Creating an automated testing workflow
18. Project 8: Repo Analyzer Agent - Real-world example: Building a security scanning agent
19. Project 9: Custom MCP Tool Set - Real-world example: Connecting to your company's internal tools
20. Project 10: Full Automation Nexus - Real-world example: Creating a complete CI/CD assistant

### Part 5: Advanced Topics
21. Security and Best Practices - Real-world example: Implementing security checks in your workflow
22. Future of AI-Driven Development - Real-world example: Preparing for AI-assisted development evolution

## Projects Structure

Each project in the `projects/` directory includes:
- `src/` - Source code
- `docs/` - Documentation
- `examples/` - Example implementations
- `tests/` - Test cases
- `skills/` - Custom skills
- `agents/` - Custom agents
- `mcp/` - MCP configurations

## Practical Implementation Status

This repository now includes practical implementations for several projects:

### Project 1: Basic Skill Builder
- **Skills**: PR template skill with good/bad examples
- **Source**: PR generator utility
- **Tests**: Unit tests for functionality
- **Examples**: Good and bad PR examples

### Project 2: Simple MCP Connector
- **MCP**: GitHub API connector configuration
- **Skills**: GitHub PR review process
- **Source**: GitHub API client implementation
- **Tests**: API client tests

### Project 3: Subagent Explorer
- **Agents**: Code analyzer subagent
- **Skills**: Code quality standards
- **Source**: Subagent framework
- **Tests**: Framework tests

### Project 4: Todo CLI with Skills
- **Skills**: Todo management standards
- **Source**: Full CLI application
- **Tests**: Application tests

### Project 5: Weather MCP Assistant
- **MCP**: Weather API connector
- **Skills**: Weather report standards
- **Source**: Weather service implementation
- **Tests**: Service tests

### Project 6: Combined Docs Helper
- **Agents**: Documentation analyzer
- **Skills**: Documentation standards
- **MCP**: API documentation generator
- **Source**: Documentation generator

## Getting Started

1. Install Claude Code: `npm install -g @anthropic-ai/code`
2. Authenticate: `claude login`
3. Navigate to your project directory
4. Start Claude Code: `claude`
5. Read through the book chapters in order
6. Follow along with the hands-on projects
7. Experiment with the concepts in your own projects

## Prerequisites

- Claude Code CLI installed
- Basic understanding of command line tools
- Familiarity with JSON configuration files
- Understanding of APIs and external services (for MCP sections)

## Contributing

This repository is designed as a learning resource. Contributions in the form of corrections, additional examples, or improved explanations are welcome.

## License

This content is provided as an educational resource.