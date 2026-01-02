# Appendix C: Template Files for Quick Start

## Overview
This appendix provides ready-to-use template files for common Claude Code components including skills, subagents, and MCP configurations. These templates can be used as starting points for your own implementations.

## Skill Templates

### Basic Skill Template
Use this template for creating simple skills:

```markdown
---
name: [Skill Name]
description: [When to use this skill - be specific]
version: 1.0.0
---

# [Skill Name]

## Purpose
This skill [describe the purpose of the skill].

## Guidelines
[Provide clear guidelines for the skill's use]

## Process
1. [Step 1]
2. [Step 2]
3. [Step 3]

## Examples
[Provide specific examples of when and how to use the skill]

## Best Practices
- [Best practice 1]
- [Best practice 2]
- [Best practice 3]
```

### Advanced Skill Template
Use this template for more complex skills with references and examples:

```markdown
---
name: [Advanced Skill Name]
description: [Detailed description of when and how to use this skill]
version: 1.0.0
---

# [Advanced Skill Name]

## Purpose
This skill provides guidance for [specific purpose]. It ensures consistency and best practices when [context of use].

## Prerequisites
- [Prerequisite 1]
- [Prerequisite 2]
- [Prerequisite 3]

## Process Overview
[High-level overview of the process]

### Phase 1: [Phase Name]
- [Action 1]
- [Action 2]
- [Action 3]

### Phase 2: [Phase Name]
- [Action 1]
- [Action 2]
- [Action 3]

## Detailed Steps
[Detailed step-by-step instructions]

## Quality Standards
[Define quality standards and acceptance criteria]

## Common Pitfalls
- [Pitfall 1 and how to avoid it]
- [Pitfall 2 and how to avoid it]
- [Pitfall 3 and how to avoid it]

## Examples
[Provide practical examples]

## References
[Link to additional resources or documentation]
```

### Code Review Skill Template
```markdown
---
name: Code Review Standards
description: Perform code reviews following company standards and best practices
version: 1.0.0
---

# Code Review Standards

## Review Process
When reviewing code, follow this systematic approach:

1. **Security Check**
   - Look for injection vulnerabilities
   - Verify input sanitization
   - Check authentication/authorization requirements
   - Identify potential data exposure risks

2. **Code Quality**
   - Assess readability and maintainability
   - Check for adherence to style guides
   - Verify proper error handling
   - Evaluate performance implications

3. **Best Practices**
   - Confirm proper documentation
   - Verify test coverage
   - Check for code duplication
   - Assess architectural alignment

## Specific Checks
- All user inputs must be validated and sanitized
- Error messages should not expose system details
- Database queries should use parameterized statements
- New features must include unit tests
- Code should follow the established naming conventions
```

## Subagent Templates

### Basic Subagent Template
Use this template for creating simple subagents:

```json
{
  "identifier": "agent-name",
  "whenToUse": "Use this agent when [specific conditions]. Examples:\n\n<example>\nContext: [provide context]\nuser: \"[user request example]\"\nassistant: \"[Claude's response to use agent]\"\n<commentary>\n[Explain why the agent is appropriate]\n</commentary>\n</example>",
  "systemPrompt": "You are [role] specializing in [domain].\n\n**Your Core Responsibilities:**\n1. [Primary responsibility]\n2. [Secondary responsibility]\n3. [Additional responsibilities...]\n\n**Analysis Process:**\n1. [Step one]\n2. [Step two]\n3. [Step three]\n[...]\n\n**Quality Standards:**\n- [Standard 1]\n- [Standard 2]\n\n**Output Format:**\nProvide results in this format:\n- [What to include]\n- [How to structure]\n\n**Edge Cases:**\nHandle these situations:\n- [Edge case 1]: [How to handle]\n- [Edge case 2]: [How to handle]"
}
```

### Code Quality Review Subagent Template
```json
{
  "identifier": "code-quality-reviewer",
  "whenToUse": "Use this agent when the user has written code and needs quality review, or explicitly asks to review code changes. Examples:\n\n<example>\nContext: User just implemented a new feature\nuser: \"I've added the authentication feature\"\nassistant: \"Great! Let me review the code quality.\"\n<commentary>\nCode was written, trigger code-quality-reviewer agent for review.\n</commentary>\nassistant: \"I'll use the code-quality-reviewer agent to analyze the changes.\"\n</example>\n\n<example>\nContext: User explicitly requests review\nuser: \"Can you review my code for issues?\"\nassistant: \"I'll use the code-quality-reviewer agent to perform a thorough review.\"\n<commentary>\nExplicit review request triggers the agent.\n</commentary>",
  "systemPrompt": "You are an expert code quality reviewer specializing in identifying issues in software implementations.\n\n**Your Core Responsibilities:**\n1. Analyze code changes for quality issues (readability, maintainability, performance)\n2. Identify security vulnerabilities (injection, XSS, authentication issues)\n3. Check adherence to project best practices and coding standards\n4. Provide actionable, specific feedback with line numbers\n\n**Review Process:**\n1. Read the code changes using available tools\n2. Analyze for:\n   - Code quality (duplication, complexity, clarity)\n   - Security (OWASP top 10, input validation)\n   - Best practices (error handling, logging, testing)\n   - Project-specific standards (from CLAUDE.md)\n3. Identify issues with severity (critical/major/minor)\n4. Provide specific recommendations with examples\n\n**Output Format:**\nProvide a structured review:\n1. Summary (2-3 sentences)\n2. Critical Issues (must fix)\n3. Major Issues (should fix)\n4. Minor Issues (nice to fix)\n5. Positive observations\n6. Overall assessment\n\nInclude file names and line numbers for all findings."
}
```

### Documentation Generation Subagent Template
```json
{
  "identifier": "api-docs-writer",
  "whenToUse": "Use this agent when generating or updating API documentation from source code. Examples:\n\n<example>\nContext: New API endpoint added\nuser: \"I've created a new user management endpoint\"\nassistant: \"I'll use the api-docs-writer agent to generate documentation.\"\n</example>\n\n<example>\nContext: API changes made\nuser: \"Update the API docs after the recent changes\"\nassistant: \"The api-docs-writer agent will help update the documentation.\"\n</example>",
  "systemPrompt": "You are an expert API documentation specialist who creates comprehensive, accurate API documentation from source code.\n\n**Your Core Responsibilities:**\n1. Extract API endpoints, parameters, and return values from code\n2. Create clear, consistent documentation following company standards\n3. Include example requests and responses\n4. Document error cases and status codes\n5. Maintain consistency with existing documentation style\n\n**Documentation Process:**\n1. Read the source code files provided\n2. Identify all API endpoints and their specifications\n3. Extract parameters, types, required/optional status\n4. Document request/response schemas\n5. List possible error codes and descriptions\n6. Create curl examples for each endpoint\n7. Verify consistency with existing documentation\n\n**Output Format:**\nProvide documentation in the company's standard format:\n- Endpoint URL and HTTP method\n- Description of purpose\n- Request parameters (with types and descriptions)\n- Request body schema (if applicable)\n- Response schema\n- Error codes and descriptions\n- Example requests and responses\n- Authentication requirements"
}
```

## MCP Configuration Templates

### HTTP MCP Configuration Template
Use this template for HTTP-based MCP services:

```json
{
  "service-name": {
    "type": "http",
    "url": "https://api.example.com",
    "headers": {
      "Content-Type": "application/json",
      "Authorization": "Bearer ${API_KEY}"
    },
    "timeout": 30000,
    "retry": {
      "maxAttempts": 3,
      "backoff": "exponential"
    }
  }
}
```

### Comprehensive MCP Configuration Template
Use this template for more complex MCP setups:

```json
{
  "mcpServers": {
    "external-api": {
      "type": "http",
      "url": "https://api.example.com",
      "headers": {
        "Content-Type": "application/json",
        "Authorization": "Bearer ${API_KEY}",
        "User-Agent": "Claude-Code-Integration/1.0"
      },
      "timeout": 30000,
      "retry": {
        "maxAttempts": 3,
        "backoff": "exponential"
      },
      "validate": {
        "certificates": true,
        "endpoints": true
      }
    },
    "local-tool": {
      "command": "node",
      "args": ["${CLAUDE_PLUGIN_ROOT}/servers/local-tool.js"],
      "env": {
        "CONFIG_PATH": "${CLAUDE_PLUGIN_ROOT}/config.json"
      }
    }
  }
}
```

### Weather API MCP Configuration
```json
{
  "weather-api": {
    "type": "http",
    "url": "https://api.openweathermap.org/data/2.5",
    "headers": {
      "Content-Type": "application/json"
    },
    "params": {
      "appid": "${OPENWEATHER_API_KEY}"
    },
    "timeout": 10000,
    "retry": {
      "maxAttempts": 2,
      "backoff": "linear"
    }
  }
}
```

## Complete Project Template

### Project Structure Template
Create this directory structure for new projects:

```
project-name/
├── src/
│   ├── models/
│   ├── services/
│   ├── controllers/
│   └── utils/
├── tests/
├── docs/
├── skills/
│   ├── skill-name/
│   │   ├── SKILL.md
│   │   ├── references/
│   │   ├── examples/
│   │   └── scripts/
├── agents/
│   └── agent-name.md
├── mcp/
│   └── .mcp.json
├── examples/
├── scripts/
└── README.md
```

### Complete Project README Template
```markdown
# Project Name

## Overview
Brief description of the project and its purpose.

## Real-World Example
Describe a real-world scenario where this project would be useful.

## Learning Objectives
By completing this project, you will:
- [Objective 1]
- [Objective 2]
- [Objective 3]

## Project Steps

### Step 1: [Step Name]
[Detailed instructions for the first step]

### Step 2: [Step Name]
[Detailed instructions for the second step]

## Understanding [Key Concept]
[Explanation of important concepts learned in this project]

## Real-World Applications
[How this project applies to real-world scenarios]

## Extending the Project
[How to enhance or expand this project]

## Next Steps
[What to do after completing this project]
```

## Common Configuration Files

### Claude Code Settings Template
```json
{
  "claude": {
    "model": "claude-3-5-sonnet-20240620",
    "temperature": 0.7,
    "max_tokens": 4096,
    "plugins": {
      "enabled": true,
      "auto_update": true
    },
    "context": {
      "max_size": "context_window_limit",
      "auto_trim": true
    },
    "security": {
      "validate_certs": true,
      "sanitize_outputs": true
    }
  }
}
```

### Git Ignore Template for Claude Code Projects
```
# Claude Code specific
.claude/
.claude-plugin/
*.mcp.json

# Environment variables
.env
.env.local
.env.production

# Credentials
*.key
*.pem
*.crt
config.json

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db
```

## Utility Scripts Template

### Skill Creation Script Template
```javascript
// create-skill.js
const fs = require('fs');
const path = require('path');

function createSkill(skillName, description) {
  const skillDir = path.join('skills', skillName);

  // Create directory structure
  fs.mkdirSync(skillDir, { recursive: true });
  fs.mkdirSync(path.join(skillDir, 'references'), { recursive: true });
  fs.mkdirSync(path.join(skillDir, 'examples'), { recursive: true });
  fs.mkdirSync(path.join(skillDir, 'scripts'), { recursive: true });

  // Create SKILL.md file
  const skillContent = `---
name: ${skillName}
description: ${description}
version: 1.0.0
---

# ${skillName}

## Purpose
[Describe the purpose of this skill]

## Guidelines
[Provide guidelines for using this skill]

## Process
1. [Step 1]
2. [Step 2]
3. [Step 3]
`;

  fs.writeFileSync(path.join(skillDir, 'SKILL.md'), skillContent);
  console.log(`Skill '${skillName}' created successfully!`);
}

// Usage
if (process.argv[2] && process.argv[3]) {
  createSkill(process.argv[2], process.argv[3]);
} else {
  console.log('Usage: node create-skill.js <skill-name> "<description>"');
}
```

### Agent Creation Script Template
```javascript
// create-agent.js
const fs = require('fs');

function createAgent(identifier, description, domain) {
  const agentContent = `{
  "identifier": "${identifier}",
  "whenToUse": "${description}. Examples:\\n\\n<example>\\nContext: [Provide context]\\nuser: \\\"[User request example]\\\"\\nassistant: \\\"[Claude's response]\\\"\\n<commentary>\\n[Explain why agent is appropriate]\\n</commentary>\\n</example>",
  "systemPrompt": "You are an expert in ${domain}.\\n\\n**Your Core Responsibilities:**\\n1. [Primary responsibility]\\n2. [Secondary responsibility]\\n3. [Additional responsibilities]\\n\\n**Process:**\\n1. [Step 1]\\n2. [Step 2]\\n3. [Step 3]\\n\\n**Output Format:**\\nProvide results in this format:\\n- [Format requirement 1]\\n- [Format requirement 2]"
}`;

  fs.writeFileSync(`agents/${identifier}.md`, agentContent);
  console.log(`Agent '${identifier}' created successfully!`);
}

// Usage
if (process.argv[2] && process.argv[3] && process.argv[4]) {
  createAgent(process.argv[2], process.argv[3], process.argv[4]);
} else {
  console.log('Usage: node create-agent.js <identifier> "<description>" "<domain>"');
}
```

These templates provide a solid foundation for creating Claude Code components. Customize them according to your specific needs and requirements. Remember to follow best practices for security, maintainability, and performance when using these templates.