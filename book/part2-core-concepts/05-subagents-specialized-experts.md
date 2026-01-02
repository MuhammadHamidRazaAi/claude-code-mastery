# Chapter 5: Subagents - Specialized Experts

## Understanding Subagents

Subagents in Claude Code are specialized AI agents that Claude can spawn to handle specific types of tasks. Rather than trying to be good at everything, Claude can call upon expert agents designed for particular domains. Think of subagents as specialized team members that Claude can consult when expertise is needed.

### What Are Subagents?

A subagent is an AI agent with:
1. **Specialized Knowledge**: Focused expertise in a specific domain
2. **Dedicated System Prompt**: Custom instructions for how to behave
3. **Specific Purpose**: Designed for particular types of tasks
4. **Autonomous Operation**: Can work independently on assigned tasks

Subagents enable you to:
- Apply specialized expertise to complex problems
- Break down large tasks into manageable components
- Maintain consistency in specialized operations
- Extend Claude's capabilities for domain-specific work

### Real-World Example: Code Quality Review Agent

Consider a software team that needs consistent, thorough code reviews. Instead of relying on general AI assistance, they create a specialized code quality review agent that focuses specifically on identifying security vulnerabilities, performance issues, and best practice violations.

## Types of Subagents

### 1. Explore Agent
- **Purpose**: Codebase exploration and understanding
- **Use Cases**: Finding code patterns, understanding architecture, locating specific functionality
- **Expertise**: Code analysis and navigation

### 2. Plan Agent
- **Purpose**: Implementation planning and architecture design
- **Use Cases**: Designing feature implementations, planning refactoring, creating development roadmaps
- **Expertise**: Software architecture and project planning

### 3. General Purpose Agent
- **Purpose**: Complex, multi-step tasks that don't fit other categories
- **Use Cases**: Research, complex problem-solving, multi-faceted analysis
- **Expertise**: General problem-solving across domains

### 4. Research Agent
- **Purpose**: Information gathering and analysis
- **Use Cases**: Technology research, best practice investigation, documentation analysis
- **Expertise**: Information retrieval and synthesis

## Creating Custom Subagents

### Agent Configuration Structure

Subagents are defined using JSON configuration that includes:

```json
{
  "identifier": "code-quality-reviewer",
  "whenToUse": "Use this agent when reviewing code changes for quality, security, and best practices",
  "systemPrompt": "You are an expert code quality reviewer..."
}
```

### Step-by-Step Agent Creation

Let's create a practical code quality review agent:

#### Step 1: Define the Agent Purpose

First, identify what specific expertise the agent will provide:
- Security vulnerability detection
- Performance optimization suggestions
- Best practice enforcement
- Code maintainability assessment

#### Step 2: Create the System Prompt

The system prompt defines how the agent behaves. Here's an example for a code quality reviewer:

```json
{
  "identifier": "code-quality-reviewer",
  "whenToUse": "Use this agent when the user has written code and needs quality review, or explicitly asks to review code changes. Examples:\n\n<example>\nContext: User just implemented a new feature\nuser: \"I've added the authentication feature\"\nassistant: \"Great! Let me review the code quality.\"\n<commentary>\nCode was written, trigger code-quality-reviewer agent for review.\n</commentary>\nassistant: \"I'll use the code-quality-reviewer agent to analyze the changes.\"\n</example>\n\n<example>\nContext: User explicitly requests review\nuser: \"Can you review my code for issues?\"\nassistant: \"I'll use the code-quality-reviewer agent to perform a thorough review.\"\n<commentary>\nExplicit review request triggers the agent.\n</commentary>",
  "systemPrompt": "You are an expert code quality reviewer specializing in identifying issues in software implementations.\n\n**Your Core Responsibilities:**\n1. Analyze code changes for quality issues (readability, maintainability, performance)\n2. Identify security vulnerabilities (injection, XSS, authentication issues)\n3. Check adherence to project best practices and coding standards\n4. Provide actionable, specific feedback with line numbers\n\n**Review Process:**\n1. Read the code changes using available tools\n2. Analyze for:\n   - Code quality (duplication, complexity, clarity)\n   - Security (OWASP top 10, input validation)\n   - Best practices (error handling, logging, testing)\n   - Project-specific standards (from CLAUDE.md)\n3. Identify issues with severity (critical/major/minor)\n4. Provide specific recommendations with examples\n\n**Output Format:**\nProvide a structured review:\n1. Summary (2-3 sentences)\n2. Critical Issues (must fix)\n3. Major Issues (should fix)\n4. Minor Issues (nice to fix)\n5. Positive observations\n6. Overall assessment\n\nInclude file names and line numbers for all findings."
}
```

#### Step 3: Implement the Agent

The agent would be saved in the `agents/` directory with a filename matching its identifier:

```
agents/
└── code-quality-reviewer.md
```

## When to Use Subagents

Subagents are most effective when:

### 1. Specialized Expertise is Needed
- Security audits requiring deep knowledge of vulnerabilities
- Performance optimization requiring understanding of algorithms
- Architecture reviews requiring design pattern expertise
- Compliance checks requiring domain-specific knowledge

### 2. Consistency is Critical
- Code reviews that must follow specific standards
- Quality assurance that requires consistent criteria
- Documentation that must adhere to templates
- Testing that follows established procedures

### 3. Complex Tasks Need Focus
- Multi-step processes that benefit from dedicated attention
- Analysis that requires specific methodologies
- Research that needs domain expertise
- Planning that requires specialized knowledge

### 4. Repetitive Specialized Work
- Regular code reviews
- Security scanning
- Performance analysis
- Documentation generation

## Real-World Example: API Documentation Agent

Let's explore how a real company might use subagents for API documentation:

### Scenario: API Corp's Documentation Challenge

API Corp maintains dozens of APIs and struggles with keeping documentation up-to-date. They create a specialized API documentation agent:

**agents/api-docs-writer.md:**
```json
{
  "identifier": "api-docs-writer",
  "whenToUse": "Use this agent when generating or updating API documentation from source code. Examples:\n\n<example>\nContext: New API endpoint added\nuser: \"I've created a new user management endpoint\"\nassistant: \"I'll use the api-docs-writer agent to generate documentation.\"\n</example>\n\n<example>\nContext: API changes made\nuser: \"Update the API docs after the recent changes\"\nassistant: \"The api-docs-writer agent will help update the documentation.\"\n</example>",
  "systemPrompt": "You are an expert API documentation specialist who creates comprehensive, accurate API documentation from source code.\n\n**Your Core Responsibilities:**\n1. Extract API endpoints, parameters, and return values from code\n2. Create clear, consistent documentation following company standards\n3. Include example requests and responses\n4. Document error cases and status codes\n5. Maintain consistency with existing documentation style\n\n**Documentation Process:**\n1. Read the source code files provided\n2. Identify all API endpoints and their specifications\n3. Extract parameters, types, required/optional status\n4. Document request/response schemas\n5. List possible error codes and descriptions\n6. Create curl examples for each endpoint\n7. Verify consistency with existing documentation\n\n**Output Format:**\nProvide documentation in the company's standard format:\n- Endpoint URL and HTTP method\n- Description of purpose\n- Request parameters (with types and descriptions)\n- Request body schema (if applicable)\n- Response schema\n- Error codes and descriptions\n- Example requests and responses\n- Authentication requirements"
}
```

This agent ensures API documentation is always accurate and consistent, reducing the burden on developers.

## Subagent Best Practices

### 1. Specific Identifiers
Use clear, descriptive identifiers that indicate the agent's purpose:

**Good:** `security-auditor`, `performance-analyzer`, `api-docs-writer`
**Avoid:** `helper`, `assistant`, `tool` (too generic)

### 2. Clear Trigger Conditions
Define when to use the agent with specific examples:

**Good:** "Use this agent when reviewing code for security vulnerabilities in web applications"
**Avoid:** "Use this agent for security" (too vague)

### 3. Comprehensive System Prompts
Include:
- Clear role definition
- Specific responsibilities
- Detailed process steps
- Expected output format
- Edge case handling

### 4. Well-Formed Examples
Structure examples to show:
- Context where the agent is useful
- User request that triggers the agent
- Claude's response to invoke the agent
- Expected outcome

## Advanced Subagent Features

### Multi-Step Workflows
Subagents can handle complex, multi-step processes:

```json
"systemPrompt": "You are an expert deployment coordinator.\n\n**Process:**\n1. Verify all tests pass\n2. Check for security vulnerabilities\n3. Generate deployment report\n4. Coordinate with team members\n5. Execute deployment steps\n6. Verify deployment success\n7. Update documentation"
```

### Integration with Skills and MCP
Subagents can leverage skills and MCP tools for enhanced capabilities:

```json
"systemPrompt": "You are a security auditor with access to specialized tools.\n\nUse the security-check skill for standard vulnerability patterns.\nAccess the vulnerability database via MCP to check for known issues.\nFollow the security review process outlined in company standards."
```

## Connecting Subagents to Real-World Workflows

Subagents become powerful when integrated into development workflows:

### Continuous Code Quality
A company might use a code quality agent that automatically reviews all pull requests, ensuring consistent standards.

### Specialized Analysis
Different agents for different types of analysis:
- Security agent for vulnerability scanning
- Performance agent for optimization suggestions
- Architecture agent for design reviews

### Knowledge Transfer
Specialized agents can capture expert knowledge and make it available to all team members.

## Next Steps

Now that you understand subagents and how to create specialized experts, you're ready to explore MCP (Model Context Protocol) - the system that allows Claude Code to connect to external services and APIs. While skills provide knowledge and subagents provide specialized expertise, MCP provides the connections to external systems that extend Claude's capabilities beyond your local environment.

In the next chapter, we'll dive deep into MCP and learn how to connect Claude Code to databases, APIs, and other external services.