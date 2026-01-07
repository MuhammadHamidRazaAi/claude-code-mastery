---
name: Code Quality Standards
description: Standards for code quality and best practices
version: 1.0.0
---

# Code Quality Standards

## Purpose
This skill defines the standards for code quality and best practices that should be followed in all projects.

## Quality Standards

### 1. Readability
- Use descriptive variable and function names
- Keep functions small and focused (single responsibility)
- Add comments for complex logic
- Follow consistent formatting

### 2. Security
- Validate all user inputs
- Use parameterized queries to prevent injection
- Implement proper authentication and authorization
- Never log sensitive information

### 3. Performance
- Optimize database queries
- Avoid unnecessary loops and computations
- Use caching appropriately
- Minimize memory usage

### 4. Testing
- Write unit tests for all business logic
- Include tests for edge cases
- Maintain high test coverage
- Test error handling paths

### 5. Documentation
- Document public APIs
- Include usage examples
- Update documentation with code changes
- Write clear commit messages

## Integration with Code Analyzer Agent
When the code-analyzer agent performs analysis, it should reference these standards to ensure consistency in quality assessment.