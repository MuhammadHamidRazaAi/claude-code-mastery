---
name: Documentation Standards
description: Standards for creating and maintaining project documentation
version: 1.0.0
---

# Documentation Standards

## Purpose
This skill defines standards for creating and maintaining clear, comprehensive, and consistent documentation.

## Documentation Structure

### 1. API Endpoints
- **Endpoint**: Full URL path with HTTP method
- **Description**: Clear explanation of what the endpoint does
- **Parameters**: List of all parameters with types, descriptions, and required/optional status
- **Request Body**: Schema for request payload if applicable
- **Response**: Schema for response payload with descriptions
- **Error Responses**: List of possible error codes and descriptions
- **Examples**: Sample requests and responses

### 2. Functions/Methods
- **Signature**: Complete function signature with parameter types
- **Description**: Clear explanation of what the function does
- **Parameters**: Description of each parameter
- **Returns**: Description of return value
- **Throws**: List of possible exceptions/errors
- **Examples**: Usage examples

### 3. Classes/Objects
- **Purpose**: Explanation of the class/object purpose
- **Properties**: List of all properties with types and descriptions
- **Methods**: Documentation for all public methods
- **Examples**: Usage examples

## Quality Standards

### 1. Clarity
- Use simple, clear language
- Avoid jargon unless necessary
- Define technical terms when first used

### 2. Completeness
- Document all public interfaces
- Include examples for complex functionality
- Mention edge cases and limitations

### 3. Accuracy
- Keep documentation synchronized with code
- Verify all examples work as described
- Update documentation when code changes

### 4. Consistency
- Use consistent formatting throughout
- Follow the same structure for similar items
- Use consistent terminology

## MCP Integration
When using external data sources (APIs, databases) to generate documentation, ensure the documentation accurately reflects the external source information and includes appropriate attribution.

## Subagent Integration
When the documentation-analyzer subagent generates documentation, it should follow these standards to ensure consistency and quality.