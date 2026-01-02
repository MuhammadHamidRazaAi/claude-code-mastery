# Chapter 7: Integration Architecture - How They Work Together

## Understanding the Layered Architecture

The true power of Claude Code emerges when skills, subagents, and MCP work together in a cohesive architecture. This chapter explores how these three components integrate to create sophisticated, automated development workflows.

### The Layered Approach

Claude Code follows a layered architecture pattern that separates concerns into distinct layers:

```
┌─────────────────────────────────────┐
│         Commands (UI Layer)         │
├─────────────────────────────────────┤
│        Agents (Orchestration)       │
├─────────────────────────────────────┤
│         Skills (Knowledge)          │
├─────────────────────────────────────┤
│     Lib (Implementation Layer)      │
│    ├── Core Logic                  │
│    ├── Integrations (MCP)          │
│    └── Utilities                   │
└─────────────────────────────────────┘
```

Each layer serves a specific purpose:
- **Commands**: User interface and entry points
- **Agents**: Orchestration and specialized processing
- **Skills**: Knowledge and guidance
- **Lib**: Implementation details and external integrations

### Real-World Example: Deploying a Feature with Automated Checks

Consider a software team that wants to implement a comprehensive deployment workflow. They combine all three concepts:

1. **Skills** provide company-specific deployment standards and best practices
2. **Subagents** handle specialized tasks like security scanning and performance testing
3. **MCP** connects to external services like CI/CD pipelines, monitoring systems, and issue trackers

## How Components Collaborate

### Skills + Subagents: Guided Specialization

Skills provide the knowledge foundation that guides subagents in their specialized tasks. When a subagent performs its function, it can reference skills to ensure consistency with organizational standards.

**Example**: A code quality subagent uses a security best practices skill to ensure its review includes company-specific security requirements.

### Subagents + MCP: Extended Capabilities

Subagents can leverage MCP tools to access external services during their specialized operations. This combination allows subagents to perform complex tasks that require external data or services.

**Example**: A database schema analysis subagent uses MCP to connect to the production database and retrieve schema information during its analysis.

### Skills + MCP: Contextual Integration

Skills can guide the use of MCP tools, ensuring that external service interactions follow organizational standards and best practices.

**Example**: A deployment skill ensures that MCP connections to the CI/CD system follow the company's deployment procedures and safety checks.

### The Complete Integration: All Three Together

When all three components work together, they create powerful, automated workflows:

```
User Request → Skill Guides Process → Subagent Handles Specialization → MCP Provides External Data → Result Delivered
```

## Real-World Example: Comprehensive CI/CD Assistant

Let's explore how a real company, DevCorp, creates a comprehensive CI/CD assistant using all three concepts:

### Scenario: DevCorp's Automated Deployment System

DevCorp wants to automate their entire deployment process while maintaining security and quality standards.

#### 1. Skills Layer: Deployment Standards
**skills/deployment-standards/SKILL.md:**
```markdown
---
name: Deployment Standards
description: Company standards for safe and secure deployments
version: 1.0.0
---

# Deployment Standards

## Pre-Deployment Checklist
- [ ] All tests pass in CI
- [ ] Security scan completed
- [ ] Performance tests passed
- [ ] Documentation updated
- [ ] Rollback plan prepared

## Deployment Process
1. Notify team of deployment
2. Run pre-deployment checks
3. Execute deployment
4. Verify deployment success
5. Update monitoring
6. Document changes
```

#### 2. Subagents Layer: Specialized Tasks
**agents/security-auditor.md:**
```json
{
  "identifier": "security-auditor",
  "whenToUse": "Use this agent when performing security checks before deployment",
  "systemPrompt": "You are a security auditor specializing in pre-deployment security checks..."
}
```

**agents/performance-tester.md:**
```json
{
  "identifier": "performance-tester",
  "whenToUse": "Use this agent when running performance tests before deployment",
  "systemPrompt": "You are a performance testing specialist..."
}
```

#### 3. MCP Layer: External Service Integration
**.mcp.json:**
```json
{
  "ci-cd-integration": {
    "type": "http",
    "url": "https://ci.example.com/api",
    "headers": {
      "Authorization": "Bearer ${CI_TOKEN}"
    }
  },
  "monitoring-integration": {
    "type": "http",
    "url": "https://monitoring.example.com/api",
    "headers": {
      "Authorization": "Bearer ${MONITORING_TOKEN}"
    }
  }
}
```

#### 4. Complete Workflow
When a developer initiates a deployment, Claude Code orchestrates the complete workflow:

1. **Skills** ensure the process follows company standards
2. **Subagents** perform specialized security and performance checks
3. **MCP** connects to CI/CD and monitoring systems
4. **Result**: Safe, automated deployment with full compliance

## Integration Patterns

### Pattern 1: Sequential Workflow
Skills guide a sequence of subagent operations, with MCP providing external data at each step:

```
[Skill: Process Guide] → [Subagent 1] → [MCP: External Data] → [Subagent 2] → [Result]
```

### Pattern 2: Parallel Processing
Multiple subagents work simultaneously, coordinated by skills and using MCP for external data:

```
                    → [Subagent 1] → [MCP: Data A]
[Skill: Coordinator]
                    → [Subagent 2] → [MCP: Data B]
```

### Pattern 3: Nested Integration
Subagents themselves use skills and MCP during their operations:

```
[Main Process] → [Subagent] → [Skill: Internal Guide] → [MCP: External Service]
```

## Best Practices for Integration

### 1. Clear Responsibility Boundaries
- Define which component handles which aspects of the workflow
- Avoid overlapping responsibilities between components
- Document the integration points clearly

### 2. Error Handling and Fallbacks
- Plan for failures in each component
- Design graceful degradation when components are unavailable
- Provide clear error messages that identify which component failed

### 3. Security Considerations
- Apply security measures at each layer
- Ensure MCP connections follow security best practices
- Validate subagent actions against security skills

### 4. Performance Optimization
- Minimize unnecessary component interactions
- Cache external data when appropriate
- Optimize the order of operations for efficiency

## Advanced Integration Examples

### Multi-Service Architecture
A complex integration that connects to multiple external services:

**Scenario**: A deployment system that connects to GitHub, Docker registry, Kubernetes cluster, and monitoring systems simultaneously.

**Implementation**:
- Skills define the deployment standards across all services
- Subagents handle service-specific operations (git operations, container management, cluster deployment, monitoring)
- MCP connects to each external service with appropriate authentication

### Real-Time Data Integration
Using WebSocket MCP connections with specialized subagents:

**Scenario**: A system that monitors real-time application metrics and automatically responds to issues.

**Implementation**:
- Skills define the response procedures for different types of issues
- Subagents specialize in different response types (scaling, alerts, rollbacks)
- MCP uses WebSocket connections to receive real-time metrics

### Cross-Team Collaboration
Integration that facilitates collaboration between different teams:

**Scenario**: A system that coordinates between development, security, and operations teams during deployments.

**Implementation**:
- Skills capture each team's requirements and procedures
- Subagents specialize in team-specific tasks
- MCP connects to team-specific tools and communication channels

## Troubleshooting Integrated Systems

### Component Isolation
When troubleshooting integrated systems, isolate components to identify the source of issues:

1. Test skills independently
2. Test subagents without MCP dependencies
3. Test MCP connections separately
4. Test the complete integration

### Logging and Monitoring
Implement comprehensive logging that tracks:
- Which components are being used
- The sequence of operations
- Performance metrics for each component
- Error conditions and their resolution

### Configuration Management
Keep integration configurations:
- Version-controlled alongside code
- Environment-specific but consistent across environments
- Documented with clear explanations of each component's role

## Next Steps

Now that you understand how skills, subagents, and MCP work together in an integrated architecture, you're ready to apply this knowledge in practical scenarios. The next part of the book covers practical applications of these concepts in real-world development workflows.

In the following chapters, we'll explore how to manage context effectively, plan complex implementations, and use these tools for testing and debugging. We'll continue to use real-world examples that demonstrate how the integrated approach creates powerful automation systems.