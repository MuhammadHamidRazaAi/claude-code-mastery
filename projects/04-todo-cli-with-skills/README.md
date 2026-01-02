# Project 4: Todo CLI with Skills

## Overview

This project combines skills with practical application by building a todo CLI system with comprehensive skills to guide its development. You'll learn how to create skills that guide the development of a complete application, ensuring consistency and best practices throughout the implementation.

## Real-World Example: Task Management System for Development Teams

Development teams often need structured approaches to task management that follow their specific workflows and standards. This project demonstrates how to create a task management system guided by skills that enforce team-specific practices and conventions.

## Learning Objectives

By completing this project, you will:
- Create comprehensive skills for application development
- Apply skills to guide the implementation of a complete feature
- Understand how skills maintain consistency across implementations
- Learn to structure skills for complex applications

## Project Steps

### Step 1: Create Application Structure

First, let's set up the basic structure for our todo CLI application:

```bash
mkdir -p todo-cli/{src,tests,docs,config}
mkdir -p todo-cli/src/{commands,models,services,utils}
```

### Step 2: Create Development Skills

Create skills that will guide the development of our todo CLI:

```bash
mkdir -p skills/todo-development/{references,examples,scripts}
```

Create `skills/todo-development/SKILL.md`:

```markdown
---
name: Todo CLI Development Guidelines
description: Guidelines for developing the todo CLI application
version: 1.0.0
---

# Todo CLI Development Guidelines

## Application Architecture

### Command Structure
- Each command should be in its own file in `src/commands/`
- Commands follow the pattern: `commandName.js`
- Each command file exports a function that takes arguments and options

### Model Structure
- Data models in `src/models/`
- Each model has validation methods
- Models handle data persistence logic
- Use consistent naming patterns

### Service Structure
- Business logic in `src/services/`
- Services interact with models and external systems
- Keep services focused on specific domains
- Implement proper error handling

## Code Standards

### File Naming
- Use kebab-case for command files: `add-todo.js`
- Use PascalCase for model classes: `TodoItem.js`
- Use camelCase for service functions: `addTodoService.js`

### Function Structure
- Each function should have a clear single responsibility
- Use JSDoc comments for all public functions
- Handle errors gracefully with try-catch blocks
- Return consistent data structures

### Error Handling
- Create custom error classes for application-specific errors
- Log errors appropriately
- Provide meaningful error messages to users
- Don't expose internal details in user-facing messages

## CLI Design Principles

### Command Interface
- Use consistent argument and option patterns
- Provide helpful help text for each command
- Follow established CLI conventions
- Support both short and long option forms

### User Experience
- Provide clear, concise feedback
- Use appropriate exit codes
- Support both interactive and batch modes
- Include progress indicators for long operations

## Testing Requirements

### Test Structure
- Test files in `tests/` directory
- Mirror the structure of `src/` directory
- Use descriptive test names
- Test both success and failure cases

### Coverage Standards
- All public functions must have tests
- Aim for 80% code coverage minimum
- Test error conditions and edge cases
- Include integration tests for command flows
```

### Step 3: Create Implementation Skills

Create `skills/todo-implementation/SKILL.md`:

```markdown
---
name: Todo CLI Implementation Patterns
description: Implementation patterns and best practices for the todo CLI
version: 1.0.0
---

# Todo CLI Implementation Patterns

## Core Implementation Steps

### 1. Todo Model Implementation
- Define TodoItem class with properties: id, title, description, completed, createdAt
- Implement validation methods
- Add serialization methods
- Include persistence methods

### 2. Todo Service Implementation
- Create TodoService with CRUD operations
- Implement data persistence (file-based storage)
- Add search and filter capabilities
- Include error handling

### 3. Command Implementation
- Create add, list, complete, delete commands
- Implement proper argument parsing
- Add help and error handling
- Ensure consistent user interface

## Data Persistence Pattern

### File-Based Storage
- Store todos in JSON format
- Use a single data file per user
- Implement atomic write operations
- Handle file locking for concurrent access

### Storage Location
- Use OS-appropriate config directory
- Create directory if it doesn't exist
- Handle permissions appropriately
- Include backup mechanisms

## Command Pattern Implementation

### Base Command Structure
```javascript
class BaseCommand {
  constructor(options = {}) {
    this.options = options;
  }

  async execute(args) {
    // Implementation
  }

  validate(args) {
    // Validation logic
  }

  formatOutput(data) {
    // Formatting logic
  }
}
```

### Argument Parsing
- Use a consistent argument parser
- Support both positional and named arguments
- Validate argument types and ranges
- Provide clear error messages for invalid arguments

## Error Handling Implementation

### Custom Error Classes
```javascript
class TodoError extends Error {
  constructor(message, code) {
    super(message);
    this.name = 'TodoError';
    this.code = code;
  }
}

class ValidationError extends TodoError {
  constructor(message) {
    super(message, 'VALIDATION_ERROR');
  }
}
```

### Error Response Pattern
- Catch errors at the command boundary
- Log internal errors for debugging
- Return user-friendly error messages
- Use appropriate exit codes

## Testing Implementation

### Unit Test Pattern
```javascript
describe('TodoService', () => {
  beforeEach(() => {
    // Setup
  });

  afterEach(() => {
    // Cleanup
  });

  it('should create a new todo', async () => {
    // Test implementation
  });
});
```

### Integration Test Pattern
- Test complete command flows
- Verify file I/O operations
- Test error scenarios
- Validate output formatting
```

### Step 4: Create a Command Development Skill

Create `skills/command-development/SKILL.md`:

```markdown
---
name: CLI Command Development
description: Guidelines for developing CLI commands for the todo application
version: 1.0.0
---

# CLI Command Development

## Command Structure

### Basic Command Template
```javascript
const { TodoService } = require('../services/TodoService');

class AddCommand {
  static description = 'Add a new todo item';

  static args = {
    title: {
      description: 'Title of the todo item',
      required: true
    }
  };

  static options = {
    description: {
      description: 'Description of the todo item',
      alias: 'd'
    }
  };

  async execute(args, options) {
    const service = new TodoService();
    const todo = await service.create(args.title, options.description);
    console.log(`Added todo: ${todo.title}`);
    return todo;
  }
}

module.exports = AddCommand;
```

## Command Categories

### Management Commands
- add: Create new todo items
- delete: Remove todo items
- complete: Mark todo items as completed
- update: Modify existing todo items

### Query Commands
- list: Display todo items with filtering
- search: Find todo items by content
- stats: Show todo statistics

### Utility Commands
- help: Display help information
- version: Show application version
- config: Manage application configuration

## Argument and Option Standards

### Argument Patterns
- Use positional arguments for required values
- Use options for optional or named parameters
- Support variadic arguments where appropriate
- Validate argument types and ranges

### Option Patterns
- Use long forms for clarity: `--verbose`
- Use short forms for convenience: `-v`
- Group related options logically
- Provide default values where appropriate

## User Experience Guidelines

### Output Formatting
- Use consistent formatting across commands
- Support both human-readable and JSON output
- Include appropriate color coding
- Handle empty results gracefully

### Help Text
- Provide clear, concise descriptions
- Include usage examples
- Document all options and arguments
- Group related commands logically

## Error Handling in Commands

### Input Validation
- Validate all user inputs
- Provide specific error messages
- Suggest alternatives when possible
- Follow consistent error code patterns

### Exit Codes
- 0: Success
- 1: General error
- 2: Usage error
- 3: Data error
- 4: Input/output error
```

### Step 5: Create Example Implementation Files

Based on the skills, let's create some example implementation files:

Create `todo-cli/src/models/TodoItem.js`:
```javascript
// Following the patterns defined in the skills
class TodoItem {
  constructor(id, title, description = '', completed = false) {
    this.id = id;
    this.title = this.validateTitle(title);
    this.description = description;
    this.completed = completed;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  validateTitle(title) {
    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      throw new Error('Todo title is required and must be a non-empty string');
    }
    if (title.length > 200) {
      throw new Error('Todo title must be 200 characters or less');
    }
    return title.trim();
  }

  markCompleted() {
    this.completed = true;
    this.updatedAt = new Date();
  }

  updateTitle(newTitle) {
    this.title = this.validateTitle(newTitle);
    this.updatedAt = new Date();
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      completed: this.completed,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}

module.exports = TodoItem;
```

Create `todo-cli/src/services/TodoService.js`:
```javascript
// Following the patterns defined in the skills
const fs = require('fs').promises;
const path = require('path');
const os = require('os');
const TodoItem = require('../models/TodoItem');

class TodoService {
  constructor() {
    this.dataDir = path.join(os.homedir(), '.todo-cli');
    this.dataFile = path.join(this.dataDir, 'todos.json');
    this.todos = new Map();
  }

  async initialize() {
    await this.ensureDataDir();
    await this.loadTodos();
  }

  async ensureDataDir() {
    try {
      await fs.access(this.dataDir);
    } catch {
      await fs.mkdir(this.dataDir, { recursive: true });
    }
  }

  async loadTodos() {
    try {
      const data = await fs.readFile(this.dataFile, 'utf8');
      const todoArray = JSON.parse(data);

      todoArray.forEach(todoData => {
        const todo = new TodoItem(
          todoData.id,
          todoData.title,
          todoData.description,
          todoData.completed
        );
        todo.createdAt = new Date(todoData.createdAt);
        todo.updatedAt = new Date(todoData.updatedAt);
        this.todos.set(todo.id, todo);
      });
    } catch (error) {
      // If file doesn't exist or is invalid, start with empty todos
      this.todos = new Map();
    }
  }

  async saveTodos() {
    const todoArray = Array.from(this.todos.values()).map(todo => todo.toJSON());
    const data = JSON.stringify(todoArray, null, 2);
    await fs.writeFile(this.dataFile, data, 'utf8');
  }

  async create(title, description = '') {
    const id = Date.now().toString();
    const todo = new TodoItem(id, title, description);
    this.todos.set(id, todo);
    await this.saveTodos();
    return todo;
  }

  async list(filter = {}) {
    let todos = Array.from(this.todos.values());

    if (filter.completed !== undefined) {
      todos = todos.filter(todo => todo.completed === filter.completed);
    }

    if (filter.search) {
      const searchTerm = filter.search.toLowerCase();
      todos = todos.filter(todo =>
        todo.title.toLowerCase().includes(searchTerm) ||
        todo.description.toLowerCase().includes(searchTerm)
      );
    }

    return todos.sort((a, b) => b.createdAt - a.createdAt);
  }

  async findById(id) {
    return this.todos.get(id) || null;
  }

  async update(id, updates) {
    const todo = this.todos.get(id);
    if (!todo) {
      throw new Error(`Todo with id ${id} not found`);
    }

    if (updates.title !== undefined) {
      todo.updateTitle(updates.title);
    }

    if (updates.description !== undefined) {
      todo.description = updates.description;
      todo.updatedAt = new Date();
    }

    if (updates.completed !== undefined) {
      if (updates.completed) {
        todo.markCompleted();
      } else {
        todo.completed = false;
        todo.updatedAt = new Date();
      }
    }

    await this.saveTodos();
    return todo;
  }

  async delete(id) {
    const exists = this.todos.has(id);
    if (exists) {
      this.todos.delete(id);
      await this.saveTodos();
      return true;
    }
    return false;
  }
}

module.exports = TodoService;
```

### Step 6: Test with Claude Code

1. Start Claude Code in the project directory
2. Use the skills to guide the development of additional components
3. Ask Claude to implement additional commands following the defined patterns

Example interaction:
```
Use the todo CLI development guidelines to implement a list command that shows all todos.
```

## Understanding Skill-Guided Development

### Consistency Through Skills
Skills ensure that all parts of the application follow the same patterns:
- Code structure and naming conventions
- Error handling approaches
- Testing patterns
- Documentation standards

### Progressive Enhancement
Skills can be refined and expanded as the application grows:
- Add new patterns as needed
- Update existing guidelines based on experience
- Create specialized skills for different components

### Team Alignment
Skills help align team members on development practices:
- New team members can quickly understand standards
- Consistent approach across different developers
- Reduced code review time for standard issues

## Real-World Applications

### Development Standards Enforcement
- Ensure all code follows company standards
- Maintain consistency across projects
- Reduce onboarding time for new developers

### Best Practices Documentation
- Capture institutional knowledge in reusable skills
- Maintain up-to-date best practices
- Share knowledge across teams

### Quality Assurance
- Guide implementation toward quality standards
- Reduce common implementation errors
- Ensure comprehensive testing

## Extending the Project

Consider enhancing your skill-guided development with:

1. **Testing Skills**: Create skills that guide test development
2. **Documentation Skills**: Skills for maintaining project documentation
3. **Deployment Skills**: Skills for deployment and release processes
4. **Security Skills**: Skills that enforce security best practices

## Next Steps

After completing this project, you'll understand how to use skills to guide comprehensive application development. You can:
- Create skills for your own development projects
- Use skills to maintain consistency across teams
- Combine skills with other Claude Code features for more sophisticated automation

In the next project, you'll create a weather assistant that combines MCP with practical application.