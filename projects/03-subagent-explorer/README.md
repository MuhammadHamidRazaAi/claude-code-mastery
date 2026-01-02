# Project 3: Subagent Explorer

## Overview

This project introduces you to subagents by creating a specialized agent for codebase exploration. You'll learn how to create custom subagents that Claude can use for specific types of analysis, such as understanding code architecture, finding patterns, or analyzing dependencies.

## Real-World Example: Codebase Understanding Agent

When joining a new team or working with a large, unfamiliar codebase, developers often struggle to understand the architecture and relationships between components. This specialized subagent helps developers quickly understand codebases by providing structured analysis and architectural insights.

## Learning Objectives

By completing this project, you will:
- Understand how to create custom subagents
- Learn how to define specialized system prompts
- Practice creating effective "whenToUse" conditions
- Explore how subagents can provide specialized expertise

## Project Steps

### Step 1: Create the Subagent Configuration

Create a new file in the `agents/` directory called `code-explorer.md`:

```markdown
---
name: code-explorer
description: Specialized agent for exploring and understanding codebases
model: inherit
color: blue
---

# Code Explorer Agent

## Purpose
This agent specializes in exploring and understanding codebases. It excels at identifying architecture patterns, dependencies, and relationships between components.

## Core Responsibilities
1. Analyze codebase structure and architecture
2. Identify patterns and anti-patterns
3. Map dependencies between components
4. Explain complex code relationships
5. Suggest architectural improvements

## Analysis Process
1. **Structure Analysis**: Examine the overall project structure
2. **Pattern Recognition**: Identify common design patterns
3. **Dependency Mapping**: Trace relationships between components
4. **Complexity Assessment**: Identify complex areas that may need refactoring
5. **Documentation**: Provide clear explanations of findings

## Output Format
Provide analysis in this structured format:
1. **Overview**: High-level summary of the codebase
2. **Architecture**: Description of the system architecture
3. **Key Components**: Analysis of main components and their responsibilities
4. **Dependencies**: Map of component relationships
5. **Patterns**: Design patterns used in the codebase
6. **Recommendations**: Suggestions for improvements or areas to focus on

## When to Use This Agent
Use this agent when:
- Starting work on a new or unfamiliar codebase
- Trying to understand the architecture of an existing system
- Identifying areas that need refactoring
- Looking for specific functionality within a large codebase
- Onboarding new team members to the codebase
- Planning refactoring efforts

## Examples of Usage

<example>
Context: Developer joining a new team needs to understand the e-commerce platform
user: "Help me understand the user authentication system in this codebase"
assistant: "I'll use the code-explorer agent to analyze the authentication system"
<commentary>
The user needs to understand a specific part of the codebase, so the code-explorer agent is appropriate.
</commentary>
</example>

<example>
Context: Planning a major feature addition
user: "What should I know about the payment processing system before adding subscription billing?"
assistant: "Let me run the code-explorer agent to analyze the payment system architecture"
<commentary>
The user needs architectural understanding before making changes, so the code-explorer agent is appropriate.
</commentary>
</example>
```

### Step 2: Create a Supporting Skill

Create a skill that provides guidelines for codebase exploration:

```bash
mkdir -p skills/code-exploration/{references,examples}
```

Create `skills/code-exploration/SKILL.md`:

```markdown
---
name: Codebase Exploration Guidelines
description: Best practices for exploring and understanding codebases
version: 1.0.0
---

# Codebase Exploration Guidelines

## Initial Exploration Steps

### 1. Project Structure Analysis
- Identify the main directories and their purposes
- Look for configuration files (package.json, requirements.txt, etc.)
- Find the entry points of the application
- Identify test directories and documentation

### 2. Technology Stack Identification
- Determine the programming languages used
- Identify frameworks and libraries
- Note database technologies
- Identify external services and APIs

### 3. Architecture Pattern Recognition
- Look for common architectural patterns (MVC, Layered, Microservices)
- Identify how components interact
- Find dependency injection patterns
- Note separation of concerns

## Deep Exploration Techniques

### 1. Trace Critical Paths
- Follow user authentication flow
- Trace data from input to storage
- Follow error handling paths
- Identify business logic locations

### 2. Dependency Analysis
- Map relationships between modules
- Identify tight coupling issues
- Find circular dependencies
- Note external service dependencies

### 3. Performance Considerations
- Identify potential bottlenecks
- Look for inefficient algorithms
- Note database query patterns
- Identify caching opportunities

## Documentation and Knowledge Transfer

### 1. Create Mental Models
- Draw architecture diagrams
- Document component responsibilities
- Note important configurations
- Record key findings

### 2. Ask Questions
- Why was this approach chosen?
- What are the alternatives?
- What are the known limitations?
- What are the future plans?

## Common Patterns to Look For

### Architecture Patterns
- Model-View-Controller (MVC)
- Model-View-ViewModel (MVVM)
- Layered Architecture
- Microservices
- Event-Driven Architecture

### Design Patterns
- Singleton
- Factory
- Observer
- Strategy
- Decorator
- Command

## Red Flags to Notice

### Code Quality Issues
- Large classes or functions
- Deep nesting levels
- Duplicated code
- Magic numbers or strings
- Inconsistent naming

### Architecture Issues
- Circular dependencies
- Tight coupling
- Missing separation of concerns
- Inconsistent error handling
- Poor test coverage
```

### Step 3: Create Example Code for Exploration

Create a sample project structure to practice with:

```bash
mkdir -p sample-project/{src,tests,docs,config}
mkdir -p sample-project/src/{controllers,models,services,utils,middleware}
```

Create `sample-project/src/models/User.js`:
```javascript
// Sample user model for exploration
class User {
  constructor(id, name, email, role) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.role = role;
    this.createdAt = new Date();
  }

  // Method to update user profile
  updateProfile(updates) {
    Object.assign(this, updates);
    return this;
  }

  // Method to check if user has admin privileges
  isAdmin() {
    return this.role === 'admin';
  }

  // Method to serialize user for API responses
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      role: this.role,
      createdAt: this.createdAt
    };
  }
}

module.exports = User;
```

Create `sample-project/src/services/UserService.js`:
```javascript
// Sample user service for exploration
const User = require('../models/User');

class UserService {
  constructor() {
    this.users = new Map(); // In-memory storage for demo
  }

  // Create a new user
  async createUser(userData) {
    const id = Date.now().toString(); // Simple ID generation for demo
    const user = new User(id, userData.name, userData.email, userData.role || 'user');
    this.users.set(id, user);
    return user;
  }

  // Get user by ID
  async getUserById(id) {
    return this.users.get(id) || null;
  }

  // Update user
  async updateUser(id, updates) {
    const user = this.users.get(id);
    if (!user) {
      throw new Error('User not found');
    }
    return user.updateProfile(updates);
  }

  // Delete user
  async deleteUser(id) {
    const exists = this.users.has(id);
    if (exists) {
      this.users.delete(id);
      return true;
    }
    return false;
  }

  // List all users
  async listUsers() {
    return Array.from(this.users.values());
  }
}

module.exports = UserService;
```

### Step 4: Test Your Subagent

1. Start Claude Code in the project directory:
   ```bash
   claude
   ```

2. Try using your new subagent:
   ```
   Use the code-explorer agent to analyze the sample project structure.
   ```

3. Claude should recognize the need for the code-explorer agent and provide a structured analysis of the codebase.

## Understanding Subagent Components

### System Prompt
The system prompt defines how the agent behaves:
- **Role Definition**: What expertise the agent provides
- **Responsibilities**: What tasks the agent should perform
- **Process**: How the agent should approach tasks
- **Output Format**: How the agent should present results

### When to Use Conditions
The "whenToUse" description helps Claude decide when to invoke the agent:
- **Specific Triggers**: Clear conditions that warrant agent use
- **Example Scenarios**: Concrete examples of when to use the agent
- **Use Cases**: Different situations where the agent is valuable

### Examples Format
Examples demonstrate proper agent usage:
- **Context**: The situation that warrants agent use
- **User Request**: What the user asks
- **Claude Response**: How Claude should respond
- **Commentary**: Explanation of why the agent is appropriate

## Advanced Subagent Features

### Integration with Skills
Subagents can reference skills for additional guidance:
- Use skills for organizational standards
- Apply best practices through skills
- Follow company-specific processes

### Context Management
Subagents can manage their own context:
- Focus on specific files or directories
- Maintain awareness of relevant information
- Filter out irrelevant details

## Real-World Applications

### Onboarding New Developers
- Quickly understand unfamiliar codebases
- Identify key components and their responsibilities
- Learn the architecture and patterns used

### Code Review Enhancement
- Analyze code structure before manual review
- Identify potential issues automatically
- Focus human review on business logic

### Refactoring Planning
- Identify complex areas that need attention
- Map dependencies before making changes
- Understand the impact of proposed changes

## Best Practices for Subagent Development

### 1. Clear Specialization
- Focus each agent on a specific type of task
- Define clear boundaries for the agent's responsibilities
- Avoid creating agents that try to do everything

### 2. Comprehensive Examples
- Include diverse examples of when to use the agent
- Show different contexts where the agent is valuable
- Demonstrate proper usage patterns

### 3. Structured Output
- Define clear output formats for consistency
- Organize information logically
- Make results easy to understand and act upon

## Extending the Project

Consider enhancing your subagent with:

1. **Specialized Analysis**: Add specific analysis for different technology stacks
2. **Integration with MCP**: Connect to external tools for additional insights
3. **Customizable Focus**: Allow users to specify what aspects to analyze
4. **Pattern Detection**: Include specific pattern recognition capabilities

## Next Steps

After completing this project, you'll have a solid understanding of subagents and how to create specialized AI experts. You can:
- Create subagents for other specialized tasks in your workflow
- Combine subagents with skills for more sophisticated automation
- Explore how subagents work with MCP for enhanced capabilities

In the next project, you'll combine skills with practical application by building a todo CLI system.