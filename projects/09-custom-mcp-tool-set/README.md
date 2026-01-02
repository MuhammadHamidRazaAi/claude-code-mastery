# Project 9: Custom MCP Tool Set

## Overview

This project combines MCP with skills to create a comprehensive set of custom tools that connect Claude Code to internal company services. You'll learn how to create MCP servers for custom services and guide their usage with comprehensive skills, creating a powerful integration system.

## Real-World Example: Internal Development Tools Integration

Companies often have internal tools and services that developers need to access regularly, such as internal documentation systems, deployment platforms, monitoring tools, and issue trackers. This project demonstrates how to create a custom MCP tool set that connects Claude Code to these internal services while using skills to guide proper usage and best practices.

## Learning Objectives

By completing this project, you will:
- Create custom MCP servers for internal services
- Develop skills that guide proper usage of external tools
- Implement comprehensive error handling and security measures
- Understand how to create guided interactions with external services

## Project Steps

### Step 1: Plan Your Internal Service Integration

Identify internal services to integrate. For this example, let's consider:
- Internal documentation system
- Deployment platform
- Monitoring and alerting system
- Issue tracking system

### Step 2: Create MCP Configuration for Internal Services

Create a comprehensive `.mcp.json` file for your internal services:

```json
{
  "internal-services": {
    "docs-system": {
      "type": "http",
      "url": "https://docs.company.internal/api",
      "headers": {
        "Content-Type": "application/json",
        "Authorization": "Bearer ${DOCS_API_KEY}"
      }
    },
    "deployment-platform": {
      "type": "http",
      "url": "https://deploy.company.internal/api",
      "headers": {
        "Content-Type": "application/json",
        "Authorization": "Bearer ${DEPLOY_API_KEY}"
      }
    },
    "monitoring-system": {
      "type": "http",
      "url": "https://monitor.company.internal/api",
      "headers": {
        "Content-Type": "application/json",
        "Authorization": "Bearer ${MONITOR_API_KEY}"
      }
    },
    "issue-tracker": {
      "type": "http",
      "url": "https://issues.company.internal/api",
      "headers": {
        "Content-Type": "application/json",
        "Authorization": "Bearer ${ISSUES_API_KEY}"
      }
    }
  }
}
```

### Step 3: Create Service Usage Skills

Create skills that guide the proper usage of each internal service:

```bash
mkdir -p skills/internal-service-usage/{references,examples,scripts}
```

Create `skills/internal-service-usage/SKILL.md`:

```markdown
---
name: Internal Service Usage Guidelines
description: Guidelines for properly using internal company services
version: 1.0.0
---

# Internal Service Usage Guidelines

## Purpose
This skill guides the proper usage of internal company services through MCP integration, ensuring best practices and security compliance.

## General Usage Principles

### 1. Security First
- Always use secure connections (HTTPS)
- Never hardcode credentials
- Follow company security policies
- Use appropriate access levels

### 2. Efficiency
- Use appropriate API endpoints
- Implement proper error handling
- Follow rate limiting guidelines
- Cache responses when appropriate

### 3. Data Privacy
- Respect data privacy policies
- Don't store sensitive information
- Use data only for intended purposes
- Follow retention policies

## Service-Specific Guidelines

### Documentation System
- Use for finding internal documentation
- Search before creating new documentation
- Update documentation when code changes
- Follow documentation standards

### Deployment Platform
- Deploy during approved windows
- Verify deployment status
- Rollback if issues occur
- Follow deployment procedures

### Monitoring System
- Check system health before deployments
- Monitor for performance issues
- Set up appropriate alerts
- Investigate alerts promptly

### Issue Tracking System
- Create issues for all significant problems
- Follow proper issue categorization
- Update issue status regularly
- Link related issues appropriately

## Best Practices

### API Usage
- Follow API rate limits
- Use appropriate HTTP methods
- Handle errors gracefully
- Validate responses

### Error Handling
- Log errors appropriately
- Provide user-friendly messages
- Implement retry logic where appropriate
- Fail safely

### Performance Considerations
- Batch requests when possible
- Use caching for frequently accessed data
- Monitor API response times
- Implement timeouts appropriately

## Compliance Requirements

### Audit Trail
- Log all service interactions
- Maintain usage records
- Follow audit requirements
- Document decisions made

### Access Control
- Use appropriate user permissions
- Follow principle of least privilege
- Monitor access patterns
- Report unauthorized access

### Data Handling
- Follow data classification policies
- Use encryption for sensitive data
- Implement proper data retention
- Secure data transmission
```

### Step 4: Create Service-Specific Skills

Create `skills/docs-system-usage/SKILL.md`:

```markdown
---
name: Documentation System Usage
description: Guidelines for using the internal documentation system
version: 1.0.0
---

# Documentation System Usage

## Purpose
This skill guides the proper use of the internal documentation system for finding, creating, and maintaining documentation.

## Search Guidelines

### Effective Search
- Use specific keywords related to your query
- Include technology or system names
- Use Boolean operators when available
- Check spelling and use synonyms

### Search Before Creating
- Always search for existing documentation
- Check related topics and sections
- Review recent updates before creating new docs
- Consider updating existing docs instead of creating new ones

## Documentation Creation

### New Documentation
- Follow the company documentation template
- Include purpose, usage, and examples
- Add appropriate tags and categories
- Get required approvals before publishing

### Update Guidelines
- Update documentation when code changes
- Include change history and reasons
- Notify stakeholders of significant changes
- Review documentation regularly

## Documentation Quality

### Content Standards
- Use clear, concise language
- Include practical examples
- Provide step-by-step instructions
- Include troubleshooting information

### Review Process
- Have documentation reviewed by subject matter experts
- Verify accuracy of information
- Ensure examples work as described
- Check for completeness

## Integration with Development

### Code-Documentation Link
- Link documentation to relevant code files
- Update documentation with code changes
- Include documentation references in code comments
- Use automated tools to maintain links

### Documentation Workflows
- Create documentation during development
- Include documentation in code reviews
- Verify documentation before deployment
- Update documentation after deployment

## Common Use Cases

### Finding Information
- Search for API documentation
- Look up system architecture
- Find deployment procedures
- Locate troubleshooting guides

### Creating Documentation
- Document new features
- Update API references
- Create how-to guides
- Write architectural decisions
```

Create `skills/deployment-system-usage/SKILL.md`:

```markdown
---
name: Deployment System Usage
description: Guidelines for using the internal deployment platform
version: 1.0.0
---

# Deployment System Usage

## Purpose
This skill guides the proper use of the internal deployment platform for deploying applications and services.

## Pre-Deployment Checklist

### 1. Code Readiness
- All tests pass in CI/CD
- Code review completed and approved
- Documentation updated
- Security scan passed

### 2. Environment Preparation
- Target environment is ready
- Database migrations prepared
- Configuration files updated
- Rollback plan prepared

### 3. Team Coordination
- Deployment window approved
- Team members notified
- Monitoring in place
- Rollback procedures ready

## Deployment Process

### 1. Deployment Request
- Submit deployment request with details
- Include change description and impact
- Specify deployment window
- Identify rollback conditions

### 2. Deployment Execution
- Follow deployment procedures
- Monitor deployment progress
- Verify deployment success
- Update deployment records

### 3. Post-Deployment Verification
- Verify application functionality
- Check system health and performance
- Confirm all services are running
- Update documentation if needed

## Deployment Types

### Production Deployment
- Follow full deployment procedures
- Use blue-green or canary deployment
- Monitor closely after deployment
- Have immediate rollback capability

### Staging Deployment
- Use for testing and validation
- Follow modified procedures
- Verify functionality before production
- Include stakeholder validation

### Hotfix Deployment
- Follow emergency procedures
- Deploy quickly but safely
- Verify fix addresses issue
- Plan for proper integration later

## Rollback Procedures

### When to Rollback
- Critical functionality broken
- Performance significantly degraded
- Security issues discovered
- Unacceptable error rates

### Rollback Process
- Execute predefined rollback plan
- Monitor system after rollback
- Verify system stability
- Document rollback reasons

## Monitoring and Alerts

### Pre-Deployment Monitoring
- Check system health before deployment
- Verify monitoring systems are working
- Set up deployment-specific alerts
- Prepare monitoring dashboard

### Post-Deployment Monitoring
- Monitor application metrics
- Check error rates and performance
- Verify user experience
- Confirm business metrics

## Best Practices

### Safety Measures
- Deploy during low-traffic periods
- Use feature flags when possible
- Implement gradual rollouts
- Maintain deployment logs

### Verification
- Test critical functionality after deployment
- Verify all services are operational
- Check data integrity
- Confirm external integrations work

### Communication
- Notify stakeholders of deployment status
- Update team on deployment progress
- Report any issues immediately
- Document deployment outcomes
```

### Step 5: Create MCP Server Examples

Create example MCP server implementations that demonstrate how to build custom MCP servers:

Create `mcp-servers/README.md`:

```markdown
# MCP Server Examples

## Overview

This directory contains examples of custom MCP server implementations that demonstrate how to create servers for internal services.

## Server Types

### HTTP Server Example
For services that expose REST APIs:

```javascript
// Example HTTP MCP server
const http = require('http');

class DocsMCP {
  constructor() {
    this.server = null;
  }

  async start() {
    this.server = http.createServer((req, res) => {
      // Handle MCP protocol requests
      // Process incoming requests
      // Call internal documentation service
      // Return results in MCP format
    });

    this.server.listen(0, 'localhost', () => {
      console.log('Docs MCP server running');
    });
  }
}

module.exports = DocsMCP;
```

### Stdio Server Example
For local tools and processes:

```javascript
// Example stdio MCP server
const readline = require('readline');

class LocalToolMCP {
  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  async start() {
    this.rl.on('line', (input) => {
      // Process MCP protocol messages
      // Execute local tool
      // Return results
    });
  }
}

module.exports = LocalToolMCP;
```

## Security Considerations

### Authentication
- Implement proper authentication for MCP servers
- Use secure credential storage
- Validate API keys and tokens
- Implement session management

### Authorization
- Check user permissions
- Validate access to resources
- Implement role-based access control
- Log access attempts

### Data Protection
- Encrypt sensitive data in transit
- Validate all inputs
- Sanitize outputs
- Implement proper error handling

## Configuration

### Environment Variables
Use environment variables for configuration:

```json
{
  "docs-server": {
    "type": "stdio",
    "command": "node",
    "args": ["${CLAUDE_PLUGIN_ROOT}/mcp-servers/docs-server.js"],
    "env": {
      "DOCS_API_KEY": "${DOCS_API_KEY}",
      "DOCS_BASE_URL": "${DOCS_BASE_URL}"
    }
  }
}
```

### Configuration Files
Store server-specific configuration in separate files:

```
mcp-servers/
├── config/
│   ├── docs.json
│   ├── deploy.json
│   └── monitoring.json
├── docs-server.js
├── deploy-server.js
└── monitoring-server.js
```

## Error Handling

### Server Errors
- Implement proper error handling
- Log errors appropriately
- Return meaningful error messages
- Implement retry logic where appropriate

### Client Errors
- Validate client requests
- Return appropriate error codes
- Provide helpful error messages
- Implement rate limiting
```

### Step 6: Create Tool Usage Examples

Create `examples/tool-usage.md`:

```markdown
# Tool Usage Examples

## Example 1: Documentation Search

```
User: Find documentation for the user authentication API.

Claude: I'll search the internal documentation system for user authentication API documentation.

[Tool use: MCP to docs-system API to search for "user authentication API"]
[Tool use: Format results according to documentation usage skill]
```

## Example 2: Deployment Status Check

```
User: Check the status of the latest deployment to production.

Claude: I'll check the deployment platform for the latest production deployment status.

[Tool use: MCP to deployment-platform API to get deployment status]
[Tool use: Apply deployment system usage guidelines]
```

## Example 3: System Health Check

```
User: What's the current status of our payment service?

Claude: I'll check the monitoring system for payment service status and health metrics.

[Tool use: MCP to monitoring-system API to get payment service metrics]
[Tool use: Apply monitoring system usage guidelines]
```

## Example 4: Issue Creation

```
User: Create a ticket for the performance issue we discovered.

Claude: I'll create a ticket in the issue tracking system following proper procedures.

[Tool use: MCP to issue-tracker API to create ticket]
[Tool use: Apply issue tracking system usage guidelines]
```

## Example 5: Comprehensive Service Check

```
User: Before deploying the new feature, check that all dependent services are healthy.

Claude: I'll check the health of all dependent services before proceeding with deployment.

[Tool use: MCP to monitoring-system API to check service health]
[Tool use: MCP to deployment-platform API to verify deployment readiness]
[Tool use: MCP to docs-system API to review deployment procedures]
[Tool use: Apply all relevant usage guidelines]
```
```

### Step 7: Create Security and Compliance Skills

Create `skills/security-compliance/SKILL.md`:

```markdown
---
name: MCP Security and Compliance
description: Security and compliance guidelines for MCP integrations
version: 1.0.0
---

# MCP Security and Compliance

## Purpose
This skill guides the secure and compliant usage of MCP integrations with internal services, ensuring data protection and regulatory compliance.

## Security Principles

### 1. Least Privilege
- Use minimum required permissions
- Regularly review access rights
- Remove unnecessary access
- Monitor access patterns

### 2. Defense in Depth
- Implement multiple security layers
- Validate inputs and outputs
- Encrypt sensitive data
- Monitor for suspicious activity

### 3. Security by Default
- Secure configurations by default
- Enable security features automatically
- Implement secure defaults
- Regular security updates

## Data Protection

### Classification
- Identify data classification levels
- Apply appropriate protection measures
- Ensure compliance with data policies
- Implement data loss prevention

### Encryption
- Encrypt data in transit (TLS 1.3)
- Encrypt sensitive data at rest
- Use strong encryption algorithms
- Manage encryption keys securely

### Access Control
- Implement role-based access control
- Use multi-factor authentication
- Regular access reviews
- Immediate access revocation when needed

## Compliance Requirements

### Regulatory Compliance
- Follow industry regulations (SOX, HIPAA, GDPR, etc.)
- Maintain compliance documentation
- Regular compliance audits
- Implement compliance monitoring

### Internal Policies
- Follow company security policies
- Adhere to data handling procedures
- Comply with incident response procedures
- Maintain audit trails

## Monitoring and Logging

### Activity Monitoring
- Log all MCP interactions
- Monitor for unusual patterns
- Alert on security events
- Maintain audit trails

### Security Monitoring
- Monitor API usage patterns
- Detect unauthorized access attempts
- Track data access and usage
- Implement security event correlation

## Incident Response

### Detection
- Implement security event detection
- Set up appropriate alerts
- Monitor for indicators of compromise
- Validate security events

### Response
- Follow incident response procedures
- Isolate affected systems
- Contain security incidents
- Document incident response

### Recovery
- Implement recovery procedures
- Restore from secure backups
- Verify system integrity
- Conduct post-incident review

## Best Practices

### Configuration Security
- Secure MCP server configurations
- Protect API keys and credentials
- Use secure communication protocols
- Implement proper error handling

### Code Security
- Validate all inputs
- Sanitize outputs
- Implement proper authentication
- Follow secure coding practices

### Operational Security
- Regular security updates
- Vulnerability management
- Security testing
- Security awareness training
```

### Step 8: Test Your MCP Tool Set

1. Set up your internal service API keys as environment variables:
   ```bash
   export DOCS_API_KEY="your-docs-api-key"
   export DEPLOY_API_KEY="your-deploy-api-key"
   export MONITOR_API_KEY="your-monitor-api-key"
   export ISSUES_API_KEY="your-issues-api-key"
   ```

2. Start Claude Code in the project directory where your `.mcp.json` file is located.

3. Try using your MCP integrations with the guidance of your skills:
   ```
   Use the internal documentation system to find information about the user authentication API following proper usage guidelines.
   ```

4. Claude should use your MCP configuration to connect to the internal service while following the usage guidelines in your skills.

## Understanding MCP-Skills Integration

### Guided Usage
1. Skills define proper usage patterns and best practices
2. MCP provides the connection to external services
3. Claude applies skills to guide MCP usage
4. Combined approach ensures secure, compliant usage

### Security Integration
- Skills enforce security policies
- MCP handles secure communication
- Authentication and authorization are managed
- Audit trails are maintained

### Best Practice Enforcement
- Skills ensure best practices are followed
- MCP provides access to necessary services
- Consistent usage patterns are maintained
- Quality and compliance are ensured

## Real-World Applications

### Development Workflow Integration
- Access internal documentation seamlessly
- Deploy applications following procedures
- Monitor system health automatically
- Create and track issues efficiently

### Security and Compliance
- Enforce security policies automatically
- Maintain compliance with regulations
- Monitor for security incidents
- Ensure proper access controls

### Productivity Enhancement
- Reduce context switching between tools
- Automate routine tasks
- Provide intelligent assistance
- Maintain consistency across teams

## Extending the Project

Consider enhancing your MCP tool set with:

1. **Additional Services**: Connect to more internal services
2. **Advanced Security**: Implement more sophisticated security measures
3. **Custom MCP Servers**: Create specialized servers for specific needs
4. **Integration Workflows**: Create complex workflows spanning multiple services

## Next Steps

After completing this project, you'll understand how to create comprehensive MCP integrations guided by skills. You can:
- Create similar integrations for other internal services
- Combine all three components (skills, subagents, MCP) for more sophisticated workflows
- Implement MCP integrations in your organization

In the final project, you'll create a full automation nexus that combines all three concepts: skills, subagents, and MCP.