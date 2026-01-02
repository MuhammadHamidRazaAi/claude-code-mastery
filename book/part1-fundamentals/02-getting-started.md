# Chapter 2: Getting Started

## Installation and Setup

Getting Claude Code up and running is straightforward, but there are a few important steps to ensure you have a smooth experience. This chapter will guide you through the installation process and help you run your first Claude Code session.

### Prerequisites

Before installing Claude Code, ensure you have:

1. **A Unix-like environment**: Claude Code works on macOS, Linux, and Windows with WSL2
2. **Node.js**: Version 18 or higher
3. **Git**: For version control integration
4. **A Claude API key**: Required for authentication

### Installation

You can install Claude Code using npm:

```bash
npm install -g @anthropic-ai/code
```

This command installs Claude Code globally on your system, making it available as the `claude` command.

### Authentication

After installation, authenticate Claude Code with your API key:

```bash
claude login
```

This command will open a browser window where you can authenticate with Anthropic and obtain your API key.

## Your First Claude Code Session

Let's start your first Claude Code session with a real-world example: onboarding a new developer to a project.

### Real-World Example: Onboarding a New Developer

Imagine you're a senior developer tasked with helping Alex, a new team member, get up to speed on your company's e-commerce platform. Traditionally, this might involve hours of documentation reading and code exploration. With Claude Code, the process becomes much more efficient.

First, navigate to your project directory:

```bash
cd /path/to/your/ecommerce-project
```

Then start Claude Code:

```bash
claude
```

This opens the Claude Code interface. Now you can ask questions like:

```
Help Alex understand the user authentication system in our e-commerce platform.
```

Claude will analyze your codebase and provide a comprehensive explanation of how authentication works in your specific system, including:

- Which files contain authentication logic
- How user sessions are managed
- What security measures are in place
- How authentication integrates with other parts of the system

### Understanding the Interface

When you start Claude Code, you'll see a terminal interface with several key elements:

1. **Command Prompt**: Where you type your requests to Claude
2. **Context Indicator**: Shows what files Claude currently has in context
3. **Tool Output**: Displays results from file reads, searches, and other operations
4. **Claude's Responses**: The AI's answers to your requests

### Basic Commands

Claude Code comes with several built-in slash commands to help you navigate:

- `/help`: Get information about available commands
- `/read <file>`: Read a specific file into Claude's context
- `/grep <pattern>`: Search for patterns in your codebase
- `/glob <pattern>`: Find files matching a pattern
- `/bash <command>`: Execute a bash command in your environment
- `/exit`: Exit Claude Code

## Understanding the Context Window

One of Claude Code's most powerful features is its context window, which allows Claude to maintain awareness of your codebase during conversations. The context window has a limited capacity, so Claude Code intelligently manages what information is available.

### How Context Works

When you ask Claude a question, it may automatically read relevant files to understand the context. For example, if you ask about a specific function, Claude might read the file containing that function, related files, and any documentation.

You can also manually add files to the context using the `/read` command:

```
/read src/auth/userService.js
```

### Context Management Best Practices

1. **Be Specific**: Ask for specific files when you need detailed information
2. **Use Search**: Use `/grep` to find relevant code before asking questions
3. **Verify Context**: Check that Claude has the right files in context before asking complex questions
4. **Manage Size**: Be aware that very large files or many files may exceed context limits

## Your First Real-World Task

Let's walk through a practical example that demonstrates Claude Code's capabilities. Alex needs to implement a new feature: adding a "guest checkout" option to the e-commerce platform.

Alex can ask Claude:

```
Help me understand the current checkout flow so I can add guest checkout functionality.
```

Claude will:

1. Search the codebase for checkout-related files
2. Analyze the current checkout process
3. Identify key components that need modification
4. Explain the flow in a beginner-friendly way
5. Suggest potential approaches for adding guest checkout

This approach helps Alex understand the system quickly and start contributing effectively.

## Common Starting Patterns

As you begin using Claude Code, you'll find several common patterns useful:

### Codebase Exploration
```
What are the main components of this project?
```

### Task Guidance
```
I need to fix the login issue where users can't reset their passwords. Where should I start?
```

### Documentation
```
Explain how the payment processing works in our system.
```

### Refactoring
```
Find all places where we use the old authentication method and suggest updates to the new system.
```

## Troubleshooting Common Issues

### API Key Problems
If you encounter authentication errors, try:
```bash
claude login
```

### Context Issues
If Claude doesn't seem to understand your codebase:
- Use `/read` to explicitly add important files
- Verify you're in the correct directory
- Try more specific queries

### Command Not Found
If the `claude` command isn't recognized:
- Ensure Node.js is installed and in your PATH
- Verify the global installation completed successfully
- Try reinstalling with `npm install -g @anthropic-ai/code`

## Next Steps

Now that you have Claude Code installed and understand the basics, you're ready to explore more advanced features. The next chapter covers the core interface elements and commands that will help you work more efficiently with Claude Code.

In the following chapters, we'll dive deep into skills, subagents, and MCP, showing you how to create custom automation for your specific development needs. We'll continue using the e-commerce platform example to demonstrate real-world applications of these concepts.