# Appendix A: Claude Code Commands Reference

## Overview
This appendix provides a comprehensive reference for all Claude Code commands, organized by category. Please note that Claude Code has specific built-in commands that are different from traditional shell commands.

## Session & Conversation Commands

### `/clear`
**Purpose**: Clears the current conversation history to start fresh
```
/clear
```

### `/compact [instructions]`
**Purpose**: Compacts the conversation history to save tokens, with optional focus instructions for the AI
```
/compact
/compact focus on the error handling code
```

### `/exit`
**Purpose**: Exits the Claude Code REPL
```
/exit
```

### `/export [filename]`
**Purpose**: Exports the current conversation history to a file or your clipboard
```
/export
/export my-session.txt
```

### `/rename <name>`
**Purpose**: Renames the current session for easier identification in the session history
```
/rename feature-implementation
```

### `/resume [session]`
**Purpose**: Resumes a previous conversation by ID or name, or opens a session picker
```
/resume
/resume feature-implementation
```

### `/rewind`
**Purpose**: Rewinds the conversation or code changes to a previous state
```
/rewind
```

## Configuration & System Commands

### `/config`
**Purpose**: Opens the Settings interface to configure Claude Code interactively
```
/config
```

### `/doctor`
**Purpose**: Runs a health check on your Claude Code installation to diagnose issues
```
/doctor
```

### `/login` and `/logout`
**Purpose**: Switches between or signs out of Anthropic accounts
```
/login
/logout
```

### `/mcp`
**Purpose**: Manages Model Context Protocol (MCP) server connections and authentication
```
/mcp
/mcp status
```

### `/model`
**Purpose**: Selects or changes the active AI model for the session
```
/model
/model claude-3-5-sonnet-20240620
```

### `/permissions`
**Purpose**: View or update tool execution and file access permissions
```
/permissions
```

### `/status`
**Purpose**: Shows current status, including version, model, and connectivity
```
/status
```

## Project & Development Commands

### `/agents`
**Purpose**: Manages custom AI subagents for specialized project tasks
```
/agents
```

### `/init`
**Purpose**: Analyzes your project and initializes a CLAUDE.md guide for context-aware code generation
```
/init
```

### `/memory`
**Purpose**: Opens and edits the CLAUDE.md memory file to update project instructions
```
/memory
```

### `/review`
**Purpose**: Requests a comprehensive code review of current changes
```
/review
```

### `/security-review`
**Purpose**: Performs a security audit of pending changes on your current branch
```
/security-review
```

### `/todos`
**Purpose**: Lists current TODO items found in the project
```
/todos
```

### `/terminal-setup`
**Purpose**: Installs essential key bindings, such as Shift+Enter for newlines
```
/terminal-setup
```

## Usage & Information Commands

### `/cost`
**Purpose**: Displays token usage and cost statistics for the current session
```
/cost
```

### `/help`
**Purpose**: Provides a full list of all available built-in and custom slash commands
```
/help
```

### `/release-notes`
**Purpose**: Displays recent updates and changes to Claude Code
```
/release-notes
```

### `/stats`
**Purpose**: Visualizes usage trends, session history, and model preferences
```
/stats
```

### `/usage`
**Purpose**: Shows subscription plan limits and current rate limit status (for Pro/Max plans)
```
/usage
```

## Command Best Practices

### 1. Session Management
- Use `/clear` to reset context when needed
- Use `/rename` to give meaningful names to important sessions
- Use `/export` to save important conversations for later reference

### 2. Project Setup
- Always run `/init` when starting in a new project to provide proper context
- Maintain your `/memory` (CLAUDE.md) file with project-specific instructions
- Use `/todos` to track outstanding tasks in your codebase

### 3. Code Quality
- Use `/review` for comprehensive code reviews
- Use `/security-review` before merging sensitive changes
- Run `/doctor` regularly to ensure system health

### 4. Configuration
- Use `/config` to customize your Claude Code experience
- Check `/status` if you encounter connectivity issues
- Manage `/permissions` carefully for security

## Troubleshooting Commands

### When Claude Code Won't Start
```
/doctor
/status
```

### When Commands Aren't Working
```
/help
/status
```

### When You Need to Reset
```
/clear
/exit
```

This reference provides the essential commands you need to work effectively with Claude Code. Remember to use `/help` at any time to see all available commands in your current context.