# Chapter 8: Context Management

## Understanding Context in Claude Code

Context is Claude Code's ability to maintain awareness of your codebase, files, and conversation history during interactions. Effective context management is crucial for productive AI-assisted development, as it determines what information Claude has available when responding to your requests.

### What is Context?

Context in Claude Code includes:
1. **File Content**: Files explicitly read into Claude's awareness
2. **Conversation History**: Previous exchanges in the current session
3. **Codebase Information**: Automatically discovered information about your project
4. **Tool Results**: Output from commands like `/grep`, `/bash`, and MCP tools

### Context Limitations

Claude Code's context has limitations:
- **Size Limit**: There's a maximum amount of text that can be in context at once
- **Token Limit**: The model has a maximum token capacity
- **Performance Impact**: Larger contexts take longer to process

## Context Management Strategies

### 1. Selective File Loading

Instead of loading entire large files, load specific sections or use search to find relevant content first.

**Good approach:**
```
/grep "authentication middleware"
/read src/middleware/auth.js
```

**Less efficient:**
```
/read src/
```

### 2. Progressive Context Building

Build context gradually as needed rather than loading everything at once:

1. Start with high-level files (package.json, README)
2. Add specific files as you dive deeper into topics
3. Remove files from context when no longer needed

### 3. Search Before Read

Use search commands to find relevant content before reading files:

```
/grep "error handling"
# Then read specific files based on search results
```

## Real-World Example: Analyzing a Large Legacy Codebase

Let's explore how a developer, Jordan, uses context management to understand a large legacy e-commerce application:

### Challenge: Understanding User Authentication

Jordan needs to understand how user authentication works in a complex, legacy application with hundreds of files.

**Step 1: Initial Exploration**
```
Jordan: Help me understand the user authentication system in this application.

Claude: I'll help you understand the authentication system. Let me search for authentication-related files first...

[Tool use: Glob to find auth-related files]
[Tool use: Grep to find authentication patterns]
```

**Step 2: Targeted Reading**
Based on the search results, Claude reads specific files:
```
[Tool use: Read to load the main authentication service]
[Tool use: Read to load the user model]
[Tool use: Read to load middleware files]
```

**Step 3: Analysis and Explanation**
```
Claude: I've analyzed the authentication system. It uses a custom JWT-based approach with the following components...
```

This approach allows Jordan to understand the system without overwhelming Claude with unnecessary context.

## Context Management Commands

### `/read` - Adding Files to Context

The `/read` command adds specific files to Claude's context:

```
/read src/services/userService.js
```

**Best Practices:**
- Use specific file paths rather than directories
- Read files progressively as needed
- Focus on files relevant to your current task

### `/grep` - Finding Relevant Content

The `/grep` command searches for patterns across your codebase:

```
/grep "import.*auth"
```

This is useful for finding relevant files before reading them.

### `/glob` - Finding Files by Pattern

The `/glob` command finds files matching specific patterns:

```
/glob "**/auth*.js"
```

Useful for identifying all files related to a specific topic.

## Advanced Context Techniques

### 1. Context Prioritization

Prioritize the most important files in your context:
- Core business logic files
- Files directly related to your current task
- Configuration files that affect behavior

### 2. Context Refreshing

When context becomes cluttered or outdated:
- Start a new Claude Code session
- Use specific file loading instead of broad searches
- Focus on the specific files needed for your current task

### 3. Cross-File Analysis

For understanding relationships between files:
- Read files that interact with each other
- Focus on interfaces and contracts between components
- Understand data flow between different parts of the system

## Context Management in Team Environments

### Onboarding New Team Members

Context management is especially valuable for onboarding:

**Example:** A new developer needs to understand how the payment processing works:

```
New Dev: How does payment processing work in our system?

Claude: Let me help you understand payment processing. First, let me find the relevant files...

[Tool use: Grep for payment-related code]
[Tool use: Read the payment service]
[Tool use: Read related configuration files]

Claude: The payment processing system works like this:
1. Payment requests come through the API gateway
2. The payment service validates the request...
```

### Codebase Knowledge Sharing

Context management helps share knowledge across teams:

- Documenting how to access relevant context for specific systems
- Creating skills that guide context loading for common tasks
- Establishing best practices for context management in team workflows

## Context and Performance

### Optimizing for Speed

Large contexts take longer to process. Optimize by:
- Loading only necessary files
- Using search to narrow down relevant content
- Removing context when moving to different topics

### Memory Management

Be aware of Claude's token limitations:
- Large files may exceed token limits
- Multiple files together may exceed limits
- Plan your context strategy accordingly

## Common Context Mistakes to Avoid

### 1. Overloading Context
Avoid loading entire directories or too many files at once, which can:
- Slow down responses
- Confuse Claude with irrelevant information
- Exceed token limits

### 2. Underloading Context
Don't provide too little context, which can result in:
- Incomplete or incorrect responses
- Claude asking for more information repeatedly
- Inability to understand specific codebase patterns

### 3. Irrelevant Context
Avoid including files that aren't relevant to your current task:
- Configuration files unrelated to your query
- Test files when analyzing production code
- Documentation files when you need implementation details

## Context Management Best Practices

### 1. Start Broad, Then Focus
- Begin with general exploration using `/glob` and `/grep`
- Gradually narrow down to specific files as needed
- Focus on the most relevant files for your current task

### 2. Document Your Context Strategy
For complex projects, maintain documentation about:
- Which files are typically needed for different types of tasks
- Common context loading patterns
- Team-specific context management practices

### 3. Use Skills for Context Management
Create skills that guide context loading for common tasks:

**skills/context-loading/SKILL.md:**
```markdown
---
name: API Context Loading
description: How to load context for API-related tasks
version: 1.0.0
---

# API Context Loading

When working with API endpoints, load these files in order:

1. The main route file
2. The controller/service being used
3. Related models/schemas
4. Authentication middleware
5. Error handling utilities
```

## Real-World Example: Daily Workflow Context Management

Let's see how context management fits into a typical development day:

### Morning: Bug Fix
```
Dev: I need to fix the issue where users can't reset their passwords.

Claude: I'll help you fix the password reset issue. Let me find the relevant files...

/grep "password reset"
/read src/auth/passwordReset.js
/read src/services/userService.js
```

### Afternoon: Feature Addition
```
Dev: I'm adding a new user preference setting.

Claude: I'll help you add the user preference setting. Let me look at the current user settings...

/read src/models/User.js
/read src/controllers/userController.js
/grep "user preferences"
```

### Evening: Code Review
```
Dev: Can you help me review these changes to the payment system?

Claude: I'll help review the payment system changes. Let me load the modified files...

/read src/services/paymentService.js
/read src/utils/paymentValidation.js
```

## Next Steps

Now that you understand how to manage context effectively, you're ready to learn about planning and execution in Claude Code. The next chapter covers how to use Claude Code for planning complex implementations, with real-world examples of planning major feature development and architectural changes.

Effective context management is the foundation that enables all other Claude Code features to work effectively. By mastering these techniques, you'll be able to work with Claude Code more efficiently and get better, more accurate results.