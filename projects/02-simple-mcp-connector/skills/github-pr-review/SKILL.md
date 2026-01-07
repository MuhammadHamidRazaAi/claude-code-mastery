---
name: GitHub PR Review Process
description: Standard process for reviewing pull requests in GitHub
version: 1.0.0
---

# GitHub PR Review Process

## Purpose
This skill guides the process of reviewing pull requests in GitHub repositories, ensuring consistency and thoroughness.

## Review Process
When reviewing a pull request, follow these steps:

### 1. Code Quality Check
- Is the code readable and maintainable?
- Does it follow established coding standards?
- Are there appropriate comments for complex logic?

### 2. Security Review
- Are there any potential security vulnerabilities?
- Is user input properly validated and sanitized?
- Are authentication and authorization properly handled?

### 3. Performance Considerations
- Are there any potential performance issues?
- Are database queries optimized?
- Are there unnecessary loops or computations?

### 4. Testing Verification
- Are there adequate unit tests?
- Do tests cover edge cases?
- Do all tests pass?

### 5. Documentation
- Is the code properly documented?
- Are there updates to relevant documentation?
- Are API changes documented?

## MCP Integration
Use MCP to connect to GitHub API to fetch PR details, comments, and related issues for comprehensive review.