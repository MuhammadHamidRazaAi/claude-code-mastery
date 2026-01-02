# Project 6: Combined Docs Helper

## Overview

This project combines skills and MCP to create a comprehensive documentation helper system. You'll learn how to maintain documentation that stays in sync with your codebase by combining local skills with external API data, creating a powerful documentation automation system.

## Real-World Example: API Documentation System

Many companies struggle to keep their API documentation up-to-date with code changes. This project demonstrates how to create a system that automatically generates and maintains documentation by combining code analysis (skills) with external API specifications (MCP), ensuring documentation remains accurate and current.

## Learning Objectives

By completing this project, you will:
- Combine skills with MCP for enhanced functionality
- Create systems that maintain documentation accuracy
- Learn to synchronize local and external data sources
- Understand how to create automated documentation workflows

## Project Steps

### Step 1: Create Documentation Skills

Create skills that guide documentation creation and maintenance:

```bash
mkdir -p skills/documentation-maintenance/{references,examples,scripts}
```

Create `skills/documentation-maintenance/SKILL.md`:

```markdown
---
name: Documentation Maintenance Guidelines
description: Guidelines for maintaining accurate and up-to-date documentation
version: 1.0.0
---

# Documentation Maintenance Guidelines

## Purpose
This skill guides the creation and maintenance of accurate, up-to-date documentation that reflects the current state of the codebase.

## Documentation Standards

### API Documentation Standards
- Include endpoint URL and HTTP method
- Document all request parameters with types and descriptions
- Specify request body schema if applicable
- Document all possible response codes and their meanings
- Include example requests and responses
- Specify authentication requirements
- Document rate limiting and other constraints

### Code Documentation Standards
- Use consistent comment formats across the codebase
- Document public APIs and interfaces
- Include examples for complex functions
- Document expected inputs and outputs
- Specify error conditions and handling
- Update documentation when code changes

### Architecture Documentation Standards
- Document system architecture and components
- Specify data flow between components
- Include deployment architecture
- Document external dependencies
- Specify integration points
- Update diagrams when architecture changes

## Documentation Synchronization

### Code-First Documentation
- Extract documentation from code comments
- Generate API documentation from code annotations
- Use reflection to document function signatures
- Keep documentation close to implementation

### External Integration
- Sync with external API specifications (OpenAPI, Swagger)
- Integrate with external documentation systems
- Fetch external API schemas when available
- Merge external and internal documentation

## Quality Assurance

### Completeness Check
- Verify all public endpoints are documented
- Check that all parameters are documented
- Ensure error responses are documented
- Validate that examples are accurate

### Accuracy Verification
- Cross-reference documentation with implementation
- Verify example requests and responses
- Check that response schemas match actual responses
- Validate authentication and authorization requirements

## Update Procedures

### Automated Updates
- Set up triggers for documentation updates
- Implement versioning for documentation changes
- Create audit trail for documentation modifications
- Schedule regular documentation reviews

### Manual Review Process
- Define review workflow for documentation changes
- Assign documentation responsibilities
- Create checklist for documentation quality
- Establish approval process for documentation updates

## Format Standards

### Markdown Structure
- Use consistent heading hierarchy
- Include proper code formatting
- Use tables for parameter documentation
- Include proper linking between related topics

### Example Standards
- Include realistic example values
- Use consistent naming conventions
- Include both successful and error examples
- Keep examples up-to-date with API changes
```

### Step 2: Create API Documentation Skills

Create `skills/api-documentation/SKILL.md`:

```markdown
---
name: API Documentation Generation
description: Guidelines for generating API documentation from code and specifications
version: 1.0.0
---

# API Documentation Generation

## Purpose
This skill guides the generation of comprehensive API documentation that accurately reflects the current API implementation.

## Documentation Process

### 1. API Discovery
- Scan codebase for API endpoints
- Identify HTTP methods for each endpoint
- Extract route patterns and parameters
- Document versioning scheme

### 2. Parameter Analysis
- Identify path parameters
- Extract query parameters
- Document request body schemas
- Specify parameter validation rules
- Include example values

### 3. Response Documentation
- Document success response schemas
- List possible error responses
- Include response headers
- Specify response codes and meanings
- Provide example responses

### 4. Authentication Documentation
- Document authentication methods
- Specify required headers or tokens
- Include example authentication requests
- Document authorization scopes if applicable
- Specify security requirements

## OpenAPI/Swagger Integration

### Specification Reading
- Parse OpenAPI/Swagger specifications
- Extract endpoint definitions
- Import parameter and response schemas
- Maintain consistency with specification

### Specification Generation
- Generate OpenAPI/Swagger from code
- Keep specification in sync with implementation
- Validate specification accuracy
- Include specification in documentation

## Example Generation

### Request Examples
- Generate example requests for each endpoint
- Include proper headers and authentication
- Use realistic parameter values
- Show both successful and error scenarios

### Response Examples
- Create example responses for success cases
- Include examples for common error responses
- Use realistic data structures
- Validate example accuracy

## Quality Standards

### Completeness
- Every endpoint must be documented
- All parameters must be specified
- All response codes must be documented
- Authentication requirements must be clear

### Accuracy
- Documentation must match implementation
- Examples must be valid and working
- Response schemas must be accurate
- Error descriptions must be precise

### Usability
- Documentation must be easy to navigate
- Examples must be copy-paste ready
- Information must be well-organized
- Search functionality must be available

## Maintenance Procedures

### Update Triggers
- Code changes trigger documentation review
- New endpoints require documentation
- API modifications update documentation
- Regular audits ensure accuracy

### Version Management
- Maintain documentation versions
- Keep documentation in sync with API versions
- Include version-specific information
- Document breaking changes clearly
```

### Step 3: Create MCP Configuration for External Documentation

Create a `.mcp.json` file to connect to external documentation systems:

```json
{
  "docs-integration": {
    "api-spec-fetcher": {
      "type": "http",
      "url": "https://api.example.com/specifications",
      "headers": {
        "Content-Type": "application/json",
        "Authorization": "Bearer ${DOCS_API_KEY}"
      }
    },
    "external-docs": {
      "type": "http",
      "url": "https://docs.example.com/api",
      "headers": {
        "Content-Type": "application/json"
      }
    },
    "schema-registry": {
      "type": "http",
      "url": "https://schemas.example.com",
      "headers": {
        "Content-Type": "application/json"
      }
    }
  }
}
```

### Step 4: Create Documentation Generation Skills

Create `skills/documentation-generation/SKILL.md`:

```markdown
---
name: Documentation Generation Process
description: Process for generating documentation by combining local code analysis with external API data
version: 1.0.0
---

# Documentation Generation Process

## Purpose
This skill guides the process of generating comprehensive documentation by combining local code analysis with external API specifications and data.

## Generation Workflow

### 1. Local Code Analysis
- Analyze source code for API endpoints
- Extract function signatures and documentation
- Identify data models and schemas
- Map relationships between components

### 2. External Data Retrieval
- Fetch API specifications from external systems
- Retrieve schema definitions from registries
- Get example data from external sources
- Synchronize with external documentation

### 3. Data Integration
- Merge local and external information
- Resolve conflicts between sources
- Validate consistency across sources
- Create unified documentation structure

### 4. Documentation Output
- Generate formatted documentation
- Create cross-references between components
- Include navigation and search capabilities
- Format for different output targets

## Data Sources Priority

### Primary: Local Code
- Use actual implementation as source of truth
- Extract information directly from code
- Ensure documentation matches implementation
- Prioritize accuracy over external sources

### Secondary: External Specifications
- Use external specs to enhance local documentation
- Fill gaps in local documentation
- Validate local implementation against specs
- Maintain consistency with external systems

### Tertiary: External Documentation
- Use external docs for additional context
- Include supplementary information
- Cross-reference with internal docs
- Avoid duplicating information

## Conflict Resolution

### Local vs External Discrepancies
- Prioritize local implementation when there's a conflict
- Flag discrepancies for review
- Document differences clearly
- Update external sources when appropriate

### Multiple External Sources
- Validate information across sources
- Use most recent or authoritative source
- Document source of information
- Flag conflicting external information

## Quality Assurance Process

### Accuracy Verification
- Cross-reference documentation with implementation
- Validate example requests and responses
- Check that schemas match actual data
- Verify authentication and authorization requirements

### Completeness Check
- Ensure all endpoints are documented
- Verify all parameters are specified
- Check that all response codes are documented
- Confirm examples are provided for each endpoint

### Consistency Review
- Maintain consistent formatting across documentation
- Ensure naming conventions are consistent
- Verify that related endpoints use consistent patterns
- Check that terminology is uniform throughout

## Automation Opportunities

### Continuous Integration
- Integrate documentation generation into CI/CD
- Validate documentation during build process
- Flag documentation issues as build failures
- Automatically update documentation on changes

### Real-time Updates
- Monitor code changes for documentation needs
- Trigger documentation updates automatically
- Validate documentation changes before merging
- Maintain documentation version history

## Output Formats

### Developer Documentation
- Comprehensive API documentation
- Code examples and usage patterns
- Authentication and integration guides
- Troubleshooting and best practices

### User Documentation
- High-level feature descriptions
- Usage guides and tutorials
- Configuration instructions
- Support and contact information

### Reference Documentation
- Complete API reference
- Data model specifications
- Error code definitions
- Version change logs
```

### Step 5: Create Example Integration Files

Create `docs-integration/api-endpoints.json` (example external API specification):

```json
{
  "openapi": "3.0.0",
  "info": {
    "title": "Example API",
    "version": "1.0.0",
    "description": "Example API for documentation demonstration"
  },
  "paths": {
    "/users": {
      "get": {
        "summary": "Get all users",
        "description": "Retrieve a list of all users",
        "parameters": [
          {
            "name": "limit",
            "in": "query",
            "description": "Maximum number of users to return",
            "schema": {
              "type": "integer",
              "minimum": 1,
              "maximum": 100,
              "default": 10
            }
          }
        ],
        "responses": {
          "200": {
            "description": "List of users",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/User"
                  }
                }
              }
            }
          }
        }
      }
    }
  },
  "components": {
    "schemas": {
      "User": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "description": "Unique identifier for the user"
          },
          "name": {
            "type": "string",
            "description": "Full name of the user"
          },
          "email": {
            "type": "string",
            "format": "email",
            "description": "Email address of the user"
          }
        },
        "required": ["id", "name", "email"]
      }
    }
  }
}
```

Create `docs-integration/local-endpoints.js` (example local code):

```javascript
// Example local API endpoint code
const express = require('express');
const router = express.Router();

/**
 * @api {get} /users Get all users
 * @apiName GetUsers
 * @apiGroup User
 * @apiDescription Retrieve a list of all users with optional filtering
 *
 * @apiParam {Number} [limit=10] Maximum number of users to return (1-100)
 * @apiParam {String} [search] Search term to filter users by name or email
 *
 * @apiSuccess {Object[]} users List of user objects
 * @apiSuccess {String} users.id Unique identifier for the user
 * @apiSuccess {String} users.name Full name of the user
 * @apiSuccess {String} users.email Email address of the user
 * @apiSuccess {Date} users.createdAt When the user account was created
 *
 * @apiSuccessExample {json} Success Response:
 *     HTTP/1.1 200 OK
 *     [
 *       {
 *         "id": "123",
 *         "name": "John Doe",
 *         "email": "john@example.com",
 *         "createdAt": "2023-01-01T00:00:00Z"
 *       }
 *     ]
 *
 * @apiErrorExample {json} Server Error:
 *     HTTP/1.1 500 Internal Server Error
 *     {
 *       "error": "Internal server error occurred"
 *     }
 */
router.get('/users', async (req, res) => {
  try {
    const { limit = 10, search } = req.query;

    // Validate parameters
    if (limit < 1 || limit > 100) {
      return res.status(400).json({ error: 'Limit must be between 1 and 100' });
    }

    // Implementation would go here
    const users = await userService.getUsers({ limit, search });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error occurred' });
  }
});

module.exports = router;
```

### Step 6: Create Integration Examples

Create `examples/documentation-integration.md`:

```markdown
# Documentation Integration Examples

## Example 1: API Endpoint Documentation

When documenting the `/users` endpoint, combine information from:

1. **Local Code**: Parameter validation, error handling, implementation details
2. **External Spec**: Complete schema definitions, response structure
3. **Documentation Skills**: Formatting standards, completeness requirements

### Generated Documentation

**GET** `/users` - Get all users

Retrieve a list of all users with optional filtering.

#### Parameters
- `limit` (integer, optional): Maximum number of users to return (1-100), default: 10
- `search` (string, optional): Search term to filter users by name or email

#### Responses
- `200`: List of users
  ```json
  [
    {
      "id": "123",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2023-01-01T00:00:00Z"
    }
  ]
  ```
- `400`: Bad request (validation error)
- `500`: Internal server error

## Example 2: Data Model Documentation

Document the User model by combining:

1. **Local Code**: Field definitions, validation rules, methods
2. **External Schema**: Complete type definitions, relationships
3. **Documentation Standards**: Formatting, examples, usage patterns

### Generated Model Documentation

**User Model**

Represents a user in the system.

#### Properties
- `id` (string): Unique identifier for the user
- `name` (string): Full name of the user
- `email` (string): Email address of the user (format: email)
- `createdAt` (date): When the user account was created

#### Required Fields
- `id`
- `name`
- `email`

#### Methods
- `validate()`: Validates the user data
- `updateProfile(updates)`: Updates user profile information
```

### Step 7: Test Your Documentation Helper

1. Set up your documentation API key as an environment variable:
   ```bash
   export DOCS_API_KEY="your-docs-api-key-here"
   ```

2. Start Claude Code in the project directory where your `.mcp.json` file is located.

3. Try asking documentation-related questions:
   ```
   Generate API documentation for the users endpoint by combining local code analysis with external specifications.
   ```

4. Claude should use your skills to guide the documentation process and MCP to access external specifications, creating comprehensive documentation.

## Understanding Skills-MCP Integration

### Data Flow
1. Skills define the documentation standards and processes
2. MCP provides access to external specifications and schemas
3. Local code analysis provides implementation details
4. Combined information creates comprehensive documentation

### Synchronization
- Local changes trigger documentation updates
- External specification changes are integrated
- Consistency is maintained across all sources
- Conflicts are resolved according to defined priorities

### Quality Assurance
- Skills ensure documentation meets quality standards
- MCP provides external validation sources
- Local analysis ensures accuracy with implementation
- Combined approach maintains comprehensive coverage

## Real-World Applications

### API Documentation Systems
- Keep API docs in sync with implementation
- Combine internal and external specifications
- Maintain comprehensive, accurate documentation
- Automate documentation updates

### Codebase Understanding
- Generate documentation for new team members
- Maintain architecture documentation
- Create comprehensive system overviews
- Document complex relationships between components

### Compliance and Standards
- Ensure documentation meets regulatory requirements
- Maintain audit trails for documentation changes
- Verify documentation completeness
- Support documentation review processes

## Extending the Project

Consider enhancing your documentation helper with:

1. **Multiple External Sources**: Integrate with various documentation systems
2. **Automated Validation**: Check documentation accuracy automatically
3. **Version Management**: Handle documentation across different versions
4. **Multi-format Output**: Generate documentation in various formats

## Next Steps

After completing this project, you'll understand how to combine skills and MCP for powerful automation systems. You can:
- Create similar systems for other documentation needs
- Combine all three components (skills, subagents, MCP) for more sophisticated workflows
- Implement automated documentation pipelines in your development process

In the next project, you'll create an automated test runner that combines skills and subagents.