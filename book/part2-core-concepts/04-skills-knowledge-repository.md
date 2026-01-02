# Chapter 4: Skills - Your Knowledge Repository

## Understanding Skills

Skills in Claude Code are reusable pieces of knowledge that guide Claude's behavior when performing specific tasks. Think of them as instruction manuals or best practice guides that Claude can reference during interactions. They're fundamental to creating consistent, organization-specific workflows.

### What Are Skills?

A skill is a markdown file containing:
1. **YAML frontmatter**: Metadata about the skill (name, description, version)
2. **Instructions**: Detailed guidance on how to perform a task
3. **Examples**: Specific scenarios where the skill applies
4. **Resources**: Additional references, scripts, or examples

Skills enable you to:
- Capture organizational knowledge and best practices
- Ensure consistent approaches to common tasks
- Automate repetitive processes
- Guide Claude's behavior for specific scenarios

### Real-World Example: Company Coding Standards Skill

Consider a software company that has established coding standards for their JavaScript applications. Instead of developers manually checking each code review for compliance, they create a skill that guides Claude to automatically check for these standards.

## Skill Architecture

### Directory Structure

Skills follow a standardized directory structure:

```
skills/
└── coding-standards/
    ├── SKILL.md              # Core skill definition
    ├── references/           # Detailed documentation
    │   ├── js-standards.md
    │   └── style-guide.md
    ├── examples/             # Example implementations
    │   ├── good-example.js
    │   └── bad-example.js
    └── scripts/              # Automation scripts
        └── check-standards.sh
```

### YAML Frontmatter

Every skill starts with YAML frontmatter that defines its metadata:

```markdown
---
name: JavaScript Coding Standards
description: Check code for compliance with company JavaScript standards
version: 1.0.0
---
```

This metadata helps Claude understand when and how to use the skill.

## Creating Your First Skill

Let's create a practical skill for a common scenario: code review based on company standards.

### Step 1: Define the Skill Structure

First, create the directory structure:

```bash
mkdir -p skills/code-review/{references,examples,scripts}
touch skills/code-review/SKILL.md
```

### Step 2: Write the Skill Definition

Create the `SKILL.md` file with the following content:

```markdown
---
name: Code Review Standards
description: Perform code review following company standards and best practices
version: 1.0.0
---

# Code Review Standards

## Purpose
This skill guides code reviews to ensure compliance with company standards, security best practices, and maintainability requirements.

## Review Process
When reviewing code, follow this systematic approach:

1. **Security Check**
   - Look for SQL injection vulnerabilities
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

### Step 3: Add Supporting Resources

Create reference materials in the `references/` directory to provide detailed guidance:

**skills/code-review/references/security-checklist.md:**
```markdown
# Security Review Checklist

## Injection Prevention
- [ ] Validate all inputs
- [ ] Use parameterized queries
- [ ] Escape special characters

## Authentication & Authorization
- [ ] Verify authentication checks
- [ ] Confirm authorization requirements
- [ ] Check for privilege escalation

## Data Protection
- [ ] Verify sensitive data is encrypted
- [ ] Check for proper access controls
- [ ] Ensure audit trails where required
```

## When to Use Skills

Skills are most effective when:

### 1. Repetitive Tasks
- Code formatting and style checks
- Documentation standards
- Security scanning procedures
- Deployment checklists

### 2. Organizational Knowledge
- Company-specific processes
- Technology stack conventions
- Architecture patterns
- Compliance requirements

### 3. Consistency Requirements
- Standardized code reviews
- Uniform error handling
- Consistent API design
- Brand and style guidelines

### 4. Training and Onboarding
- New developer onboarding procedures
- Technology-specific guidance
- Best practice documentation
- Troubleshooting guides

## Real-World Example: Onboarding Skill

Let's look at how a real company might use skills for onboarding new developers:

### Scenario: TechCorp's New Developer Onboarding

TechCorp has a comprehensive onboarding process for new developers. They create an onboarding skill to guide the process:

**skills/new-dev-onboarding/SKILL.md:**
```markdown
---
name: New Developer Onboarding
description: Guide for onboarding new developers to the team
version: 1.0.0
---

# New Developer Onboarding

## Welcome Process
When onboarding a new developer, ensure they complete these steps:

### Day 1: Environment Setup
- [ ] Install development tools
- [ ] Set up local development environment
- [ ] Configure IDE with company settings
- [ ] Access version control system

### Day 2: Codebase Understanding
- [ ] Review architecture documentation
- [ ] Understand deployment process
- [ ] Learn testing procedures
- [ ] Meet with team members

### Week 1: First Assignment
- [ ] Complete first small task
- [ ] Code review with mentor
- [ ] Update documentation
- [ ] Add tests for new functionality
```

This skill ensures consistency in the onboarding process and captures institutional knowledge.

## Skill Best Practices

### 1. Clear Trigger Phrases
Use specific, actionable language in descriptions to help Claude understand when to use the skill:

**Good:** "Use this skill when reviewing pull requests for security compliance"
**Avoid:** "Use this skill for security" (too vague)

### 2. Progressive Disclosure
Structure skills with:
- High-level overview in the main SKILL.md
- Detailed information in references/
- Examples in examples/
- Automation in scripts/

### 3. Third-Person Perspective
Write skills in third person for objective guidance:

**Good:** "This skill should be used when reviewing code for security issues"
**Avoid:** "Use this skill to review code for security issues"

### 4. Imperative Language
Use clear, actionable language in the skill body:

**Good:** "Verify all inputs are sanitized before processing"
**Avoid:** "Inputs should be sanitized before processing"

## Advanced Skill Features

### Conditional Logic
Skills can include conditional guidance:

```markdown
## Error Handling Guidelines

For API endpoints:
- If the error is client-side (4xx), return appropriate error message
- If the error is server-side (5xx), log the error and return generic message
- Always log errors for debugging purposes
```

### Integration with Other Tools
Skills can reference external tools and resources:

```markdown
## Deployment Checklist

Before deploying:
1. Run automated tests: `npm test`
2. Check for security vulnerabilities: `npm audit`
3. Verify code coverage is above 80%
4. Update deployment documentation
```

## Connecting Skills to Real-World Workflows

Skills become powerful when integrated into daily workflows. For example:

### Continuous Integration Enhancement
A company might create a skill that Claude uses during code reviews to automatically check for:
- Security vulnerabilities
- Performance issues
- Style guide compliance
- Test coverage requirements

### Knowledge Management
Skills can serve as living documentation that's always accessible to Claude:
- Architecture decisions
- Technology choices
- Best practices
- Troubleshooting guides

## Next Steps

Now that you understand skills and how to create them, you're ready to explore subagents - specialized AI experts that Claude can call upon for specific tasks. Skills provide the knowledge foundation, while subagents provide specialized expertise for complex tasks.

In the next chapter, we'll dive deep into subagents and learn how to create specialized agents for specific types of development work.