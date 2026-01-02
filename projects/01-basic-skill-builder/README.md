# Project 1: Basic Skill Builder

## Overview

This project introduces you to creating your first Claude Code skill. You'll build a simple skill that automates a common development task: creating a standardized pull request template.

## Real-World Example: Team PR Template Skill

Many development teams struggle with inconsistent pull requests that lack proper context, testing information, or change descriptions. This skill will guide Claude to create consistent, comprehensive pull requests that follow your team's standards.

## Learning Objectives

By completing this project, you will:
- Understand the structure of Claude Code skills
- Learn how to create YAML frontmatter for skills
- Practice writing clear, actionable skill instructions
- Understand when and how skills are triggered

## Project Steps

### Step 1: Create the Skill Directory Structure

First, create the standard skill directory structure:

```bash
mkdir -p skills/pr-template/{references,examples,scripts}
```

### Step 2: Create the Main Skill File

Create `skills/pr-template/SKILL.md` with the following content:

```markdown
---
name: Pull Request Template
description: Create standardized pull requests following team best practices
version: 1.0.0
---

# Pull Request Template

## Purpose
This skill guides the creation of standardized pull requests that include all necessary information for effective code review.

## Template Structure
When creating a pull request, include these sections:

### Summary
- Brief description of the changes
- Why these changes are needed
- How the changes address the problem

### Changes Made
- List of specific changes
- Files modified
- New files created

### Testing
- How the changes were tested
- Test scenarios covered
- Any edge cases considered

### Reviewer Notes
- Areas that need special attention
- Questions for reviewers
- Related issues or PRs
```

### Step 3: Add Supporting References

Create `skills/pr-template/references/team-standards.md`:

```markdown
# Team Pull Request Standards

## Title Format
- Use imperative mood: "Add user authentication" not "Added user authentication"
- Be specific: "Add JWT authentication for API endpoints" rather than "Add authentication"

## Description Requirements
- Link to related issues
- Explain the problem being solved
- Describe the approach taken
- Mention any breaking changes
- Include screenshots if UI changes are involved

## Review Process
- PRs must have at least one approval
- Automated tests must pass
- Security scan must pass
- Documentation updated if needed
```

### Step 4: Add Examples

Create `skills/pr-template/examples/good-pr.md`:

```markdown
# Example: Good Pull Request

## Title: Add JWT authentication for API endpoints

## Description:
### Summary
This PR adds JWT-based authentication to protect our API endpoints. The changes ensure that only authenticated users can access protected resources.

### Changes Made
- Added JWT middleware for authentication
- Created authentication service for token generation
- Updated API routes to require authentication
- Added tests for authentication flow

### Testing
- Verified authentication flow works correctly
- Tested invalid token handling
- Confirmed unauthenticated requests are rejected
- Ran security scan to ensure no vulnerabilities

### Reviewer Notes
- Pay special attention to the token expiration logic
- The password hashing implementation should be reviewed for security
- Related to issue #123
```

### Step 5: Test Your Skill

Now you can use your skill in Claude Code. Start Claude Code in your project directory and try:

```
Create a pull request for adding user profile editing functionality.
```

Claude should use your skill to guide the creation of a comprehensive pull request following your team's standards.

## Understanding the Skill Components

### YAML Frontmatter
The section between `---` at the top of the file contains metadata:
- `name`: How Claude identifies the skill
- `description`: When Claude should use this skill
- `version`: For tracking skill updates

### Skill Body
The main content provides:
- Clear instructions for Claude
- Step-by-step processes
- Guidelines and best practices

## Best Practices Demonstrated

1. **Clear Trigger Description**: The description helps Claude understand when to use the skill
2. **Structured Content**: Organized sections make the skill easy to follow
3. **Examples**: Good examples help Claude understand the expected output
4. **References**: Additional documentation provides deeper context

## Extending the Skill

Consider enhancing your skill with:

1. **Branch Naming Standards**: Add guidance for branch naming conventions
2. **Commit Message Standards**: Include conventional commit guidelines
3. **Code Review Checklist**: Add items reviewers should check for
4. **Security Considerations**: Include security-specific PR requirements

## Next Steps

After completing this project, you'll have a foundational understanding of Claude Code skills. You can:
- Create skills for other common tasks in your workflow
- Add more detailed references and examples to your skills
- Combine skills with other Claude Code features for more complex automation

In the next project, you'll explore MCP by creating a simple connector to an external service.