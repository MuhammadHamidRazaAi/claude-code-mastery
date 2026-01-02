# Project 8: Repo Analyzer Agent

## Overview

This project combines subagents with MCP to create a comprehensive repository analysis system. You'll learn how to create specialized agents that can analyze codebases using both local analysis and external services, creating a powerful code analysis and security scanning system.

## Real-World Example: Security and Code Quality Scanner

Development teams need to maintain high code quality and security standards across their repositories. This project demonstrates how to create an intelligent analyzer that combines local code analysis with external security and quality services to provide comprehensive repository insights.

## Learning Objectives

By completing this project, you will:
- Create specialized subagents for different types of analysis
- Connect to external services using MCP for enhanced analysis
- Combine local and external analysis for comprehensive insights
- Implement automated analysis workflows

## Project Steps

### Step 1: Create Repository Analysis Subagents

Create specialized subagents for different types of analysis:

Create `agents/code-quality-analyzer.md`:

```json
{
  "identifier": "code-quality-analyzer",
  "whenToUse": "Use this agent when analyzing code quality, identifying issues, and suggesting improvements. Examples:\n\n<example>\nContext: Reviewing a pull request for quality issues\nuser: \"Analyze this code for quality issues and best practices\"\nassistant: \"I'll use the code-quality-analyzer agent to review the code quality\"\n<commentary>\nCode quality review is needed, so the code-quality-analyzer agent is appropriate.\n</commentary>\n</example>\n\n<example>\nContext: Preparing for a major refactoring\nuser: \"Analyze the user service for quality issues before refactoring\"\nassistant: \"The code-quality-analyzer agent will help identify issues\"\n<commentary>\nPre-refactoring analysis is needed, so the code-quality-analyzer agent is appropriate.\n</commentary>",
  "systemPrompt": "You are a code quality analysis expert specializing in identifying issues in software implementations.\n\n**Your Core Responsibilities:**\n1. Analyze code for quality issues (readability, maintainability, performance)\n2. Identify potential bugs and logical errors\n3. Check adherence to project best practices and coding standards\n4. Assess code complexity and suggest simplifications\n5. Identify code duplication and suggest refactoring\n\n**Analysis Process:**\n1. Examine code structure and organization\n2. Analyze for common anti-patterns\n3. Check code complexity metrics\n4. Identify maintainability issues\n5. Assess test coverage implications\n6. Provide specific, actionable recommendations\n\n**Quality Standards:**\n- Follow established coding standards\n- Consider performance implications\n- Assess maintainability and readability\n- Identify potential future issues\n\n**Output Format:**\nProvide analysis with:\n1. Summary of key findings\n2. Critical quality issues (must address)\n3. Major quality issues (should address)\n4. Minor quality issues (could address)\n5. Positive observations\n6. Specific recommendations with examples\n\nInclude file names and line numbers for all findings."
}
```

Create `agents/security-analyzer.md`:

```json
{
  "identifier": "security-analyzer",
  "whenToUse": "Use this agent when analyzing code for security vulnerabilities and security best practices. Examples:\n\n<example>\nContext: Security review of new authentication system\nuser: \"Scan this authentication code for security vulnerabilities\"\nassistant: \"I'll use the security-analyzer agent to identify security issues\"\n<commentary>\nSecurity analysis is needed, so the security-analyzer agent is appropriate.\n</commentary>\n</example>",
  "systemPrompt": "You are a security analysis expert specializing in identifying vulnerabilities and security issues in code.\n\n**Your Core Responsibilities:**\n1. Identify common security vulnerabilities (OWASP Top 10)\n2. Check for insecure coding practices\n3. Analyze authentication and authorization implementations\n4. Verify input validation and sanitization\n5. Assess configuration security\n\n**Security Analysis Process:**\n1. Scan for injection vulnerabilities (SQL, XSS, command, etc.)\n2. Check authentication and session management\n3. Verify authorization and access controls\n4. Analyze input validation and output encoding\n5. Review configuration files for security issues\n6. Identify potential attack vectors\n7. Assess cryptographic implementations\n\n**Security Standards:**\n- Follow OWASP security guidelines\n- Check for proper error handling\n- Verify secure communication protocols\n- Assess privilege management\n\n**Output Format:**\nProvide security analysis with:\n1. Summary of security posture\n2. Critical vulnerabilities (immediate attention needed)\n3. High severity issues (address soon)\n4. Medium severity issues (address as planned)\n5. Low severity issues (monitor)\n6. Security recommendations\n7. Risk assessment for each finding\n\nInclude file names, line numbers, and potential impact for all findings."
}
```

Create `agents/architecture-analyzer.md`:

```json
{
  "identifier": "architecture-analyzer",
  "whenToUse": "Use this agent when analyzing system architecture, dependencies, and design patterns. Examples:\n\n<example>\nContext: Evaluating architecture before adding new features\nuser: \"Analyze the current architecture for scalability issues\"\nassistant: \"I'll use the architecture-analyzer agent to assess the system architecture\"\n<commentary>\nArchitecture analysis is needed, so the architecture-analyzer agent is appropriate.\n</commentary>\n</example>",
  "systemPrompt": "You are an architecture analysis expert specializing in evaluating system design, dependencies, and architectural patterns.\n\n**Your Core Responsibilities:**\n1. Analyze system architecture and design patterns\n2. Identify architectural anti-patterns\n3. Assess component dependencies and coupling\n4. Evaluate scalability and performance implications\n5. Review architectural decisions and trade-offs\n\n**Architecture Analysis Process:**\n1. Map system components and their relationships\n2. Identify architectural patterns in use\n3. Analyze component dependencies and coupling\n4. Assess scalability and performance characteristics\n5. Evaluate maintainability and extensibility\n6. Identify potential architectural issues\n7. Suggest architectural improvements\n\n**Architecture Standards:**\n- Follow established architectural patterns\n- Assess separation of concerns\n- Evaluate scalability considerations\n- Consider maintainability and testability\n\n**Output Format:**\nProvide architecture analysis with:\n1. Architecture overview and patterns used\n2. Component relationship map\n3. Dependency analysis\n4. Scalability assessment\n5. Identified architectural issues\n6. Recommendations for improvements\n7. Suggested architectural changes\n\nInclude component names, relationships, and specific architectural concerns."
}
```

### Step 2: Create Analysis Skills

Create skills that guide the analysis process:

```bash
mkdir -p skills/repo-analysis/{references,examples,scripts}
```

Create `skills/repo-analysis/SKILL.md`:

```markdown
---
name: Repository Analysis Guidelines
description: Guidelines for comprehensive repository analysis and assessment
version: 1.0.0
---

# Repository Analysis Guidelines

## Purpose
This skill guides comprehensive analysis of repositories, covering code quality, security, architecture, and maintainability aspects.

## Analysis Categories

### 1. Code Quality Analysis
- Readability and maintainability assessment
- Code complexity evaluation
- Best practices verification
- Performance considerations
- Test coverage analysis

### 2. Security Analysis
- Vulnerability identification
- Security best practices verification
- Authentication and authorization review
- Input validation assessment
- Configuration security review

### 3. Architecture Analysis
- System architecture evaluation
- Component dependency mapping
- Scalability assessment
- Design pattern analysis
- Technology stack review

### 4. Maintainability Analysis
- Code organization assessment
- Documentation quality review
- Testing strategy evaluation
- Deployment process review
- Monitoring and observability assessment

## Analysis Process

### 1. Initial Assessment
- Identify repository type and technology stack
- Map main components and directories
- Identify entry points and main flows
- Assess overall repository size and complexity

### 2. Deep Analysis
- Analyze code quality metrics
- Review security implementations
- Evaluate architectural decisions
- Assess testing coverage and quality
- Review documentation and processes

### 3. Risk Assessment
- Identify potential issues and risks
- Prioritize findings by severity
- Assess impact and likelihood
- Consider remediation complexity
- Evaluate business impact

### 4. Recommendations
- Provide specific, actionable recommendations
- Prioritize recommendations by impact
- Consider implementation effort
- Suggest immediate actions
- Plan for longer-term improvements

## Quality Metrics

### Code Quality Indicators
- Cyclomatic complexity
- Lines of code per function/class
- Code duplication percentage
- Test coverage percentage
- Code style compliance

### Security Indicators
- Number of vulnerabilities found
- Security best practices compliance
- Authentication/authorization strength
- Data protection measures
- Security testing coverage

### Architecture Indicators
- Component coupling and cohesion
- Architecture pattern adherence
- Scalability characteristics
- Performance bottlenecks
- Technology modernization needs

## Reporting Standards

### Report Structure
- Executive summary
- Detailed findings by category
- Risk assessment
- Recommendations
- Implementation roadmap

### Finding Classification
- Critical: Immediate attention required
- High: Address as soon as possible
- Medium: Address in planned work
- Low: Monitor and address as appropriate

### Recommendation Format
- Clear description of the issue
- Rationale for the recommendation
- Suggested implementation approach
- Estimated effort and timeline
- Expected benefits
```

### Step 3: Create MCP Configuration for External Analysis Services

Create a `.mcp.json` file to connect to external analysis services:

```json
{
  "analysis-services": {
    "security-scanner": {
      "type": "http",
      "url": "https://security.example.com/api/scan",
      "headers": {
        "Content-Type": "application/json",
        "Authorization": "Bearer ${SECURITY_API_KEY}"
      }
    },
    "code-quality-service": {
      "type": "http",
      "url": "https://quality.example.com/api/analyze",
      "headers": {
        "Content-Type": "application/json",
        "Authorization": "Bearer ${QUALITY_API_KEY}"
      }
    },
    "dependency-checker": {
      "type": "http",
      "url": "https://deps.example.com/api/check",
      "headers": {
        "Content-Type": "application/json",
        "Authorization": "Bearer ${DEPS_API_KEY}"
      }
    }
  }
}
```

### Step 4: Create Analysis Workflow Skills

Create `skills/analysis-workflow/SKILL.md`:

```markdown
---
name: Analysis Workflow Process
description: Process for conducting comprehensive repository analysis using multiple tools and services
version: 1.0.0
---

# Analysis Workflow Process

## Purpose
This skill guides the comprehensive analysis of repositories using both internal analysis (subagents) and external services (MCP).

## Analysis Workflow

### Phase 1: Preparation
1. **Repository Setup**
   - Identify repository type and technology stack
   - Determine analysis scope and objectives
   - Gather necessary configuration files
   - Set up analysis environment

2. **Tool Selection**
   - Choose appropriate subagents for analysis types needed
   - Identify relevant external services via MCP
   - Configure analysis parameters and thresholds
   - Set up reporting and notification systems

### Phase 2: Local Analysis
1. **Code Quality Analysis**
   - Use code-quality-analyzer subagent
   - Identify complexity issues
   - Check for best practices violations
   - Assess maintainability

2. **Architecture Analysis**
   - Use architecture-analyzer subagent
   - Map component relationships
   - Identify architectural issues
   - Assess scalability concerns

3. **Security Analysis**
   - Use security-analyzer subagent
   - Identify potential vulnerabilities
   - Check security best practices
   - Assess configuration security

### Phase 3: External Analysis
1. **Security Scanning**
   - Use MCP to connect to external security scanner
   - Upload code or provide repository access
   - Retrieve security scan results
   - Integrate with local security findings

2. **Dependency Analysis**
   - Use MCP to check for vulnerable dependencies
   - Identify outdated packages
   - Assess license compliance
   - Evaluate security of dependencies

3. **Quality Metrics**
   - Use external quality services via MCP
   - Retrieve objective quality metrics
   - Compare with industry benchmarks
   - Identify improvement opportunities

### Phase 4: Integration and Reporting
1. **Result Integration**
   - Combine local and external analysis results
   - Resolve conflicts between findings
   - Prioritize findings consistently
   - Create unified view of issues

2. **Report Generation**
   - Create comprehensive analysis report
   - Include executive summary
   - Provide detailed findings by category
   - Offer actionable recommendations

## Quality Assurance

### Accuracy Verification
- Cross-reference findings from multiple sources
- Verify external service results with local analysis
- Validate critical findings manually
- Document analysis methodology

### Completeness Check
- Ensure all analysis categories are covered
- Verify all relevant external services are used
- Check that all major components are analyzed
- Confirm reporting requirements are met

## Continuous Analysis

### Scheduled Analysis
- Set up regular analysis runs
- Configure analysis triggers (commits, PRs, etc.)
- Monitor analysis results over time
- Track improvement progress

### Integration with Development Workflow
- Integrate analysis into CI/CD pipeline
- Set up quality gates based on analysis results
- Configure notifications for critical issues
- Create automated issue tracking
```

### Step 5: Create Example Analysis Results

Create `analysis-examples/sample-report.md`:

```markdown
# Repository Analysis Report

## Executive Summary

The analysis of the sample repository reveals several areas for improvement in code quality, security, and architecture. The repository has moderate complexity with good test coverage but contains some security vulnerabilities that need immediate attention.

## Detailed Findings

### Code Quality Issues

**Critical:**
- Function `processUserData` in `src/services/userService.js` has cyclomatic complexity of 15 (threshold: 10)
- Large class `AuthenticationManager` with 500+ lines of code

**High:**
- Code duplication found in validation functions (15% duplication rate)
- Several functions lack proper error handling

**Medium:**
- Inconsistent naming conventions in some modules
- Missing documentation for 30% of public functions

### Security Issues

**Critical:**
- SQL injection vulnerability in user search function (src/db/userQueries.js:45)
- Hardcoded credentials found in configuration file

**High:**
- Missing input validation in API endpoints
- Weak password hashing algorithm detected

**Medium:**
- Missing security headers in HTTP responses
- Insecure session management configuration

### Architecture Issues

**High:**
- Tight coupling between user service and payment service
- Missing separation of concerns in main controller

**Medium:**
- Monolithic structure could benefit from microservices
- Caching strategy is not well-defined

## Recommendations

### Immediate Actions (Critical Issues)
1. Fix SQL injection vulnerability immediately
2. Remove hardcoded credentials and use environment variables
3. Refactor complex function into smaller, focused functions

### Planned Improvements (High Issues)
1. Implement input validation middleware
2. Improve error handling across services
3. Refactor tightly coupled components

### Future Enhancements (Medium Issues)
1. Implement proper documentation standards
2. Add security headers to all responses
3. Consider architectural refactoring for better scalability

## Risk Assessment

- **High Risk**: Critical security vulnerabilities pose immediate threat
- **Medium Risk**: Architecture issues may impact scalability
- **Low Risk**: Code quality issues affect maintainability but not security
```

### Step 6: Create Analysis Integration Examples

Create `examples/analysis-integration.md`:

```markdown
# Analysis Integration Examples

## Example 1: Security Analysis Workflow

When analyzing a repository for security issues, combine:

1. **Local Security Analysis** (security-analyzer subagent):
   - Scans code for vulnerabilities
   - Checks for insecure patterns
   - Reviews authentication implementations

2. **External Security Scanning** (MCP to security service):
   - Comprehensive vulnerability scan
   - Dependency security check
   - Configuration security assessment

### Integrated Security Analysis Process

```
User: Analyze this repository for security vulnerabilities.

Claude: I'll conduct a comprehensive security analysis using both internal and external tools.

[Tool use: security-analyzer subagent to scan local code]
[Tool use: MCP to external security scanner]
[Tool use: MCP to dependency checker]
[Tool use: Integrate results and generate report]
```

## Example 2: Code Quality Assessment

When assessing code quality, combine:

1. **Local Quality Analysis** (code-quality-analyzer subagent):
   - Complexity analysis
   - Best practices checking
   - Maintainability assessment

2. **External Quality Metrics** (MCP to quality service):
   - Objective quality metrics
   - Industry benchmarking
   - Historical trend analysis

### Integrated Quality Assessment Process

```
User: Assess the code quality of our user service.

Claude: I'll analyze the code quality using both internal analysis and external metrics.

[Tool use: code-quality-analyzer subagent for local analysis]
[Tool use: MCP to external quality service for metrics]
[Tool use: Integrate results and provide recommendations]
```
```

### Step 7: Test Your Repo Analyzer

1. Set up your analysis API keys as environment variables:
   ```bash
   export SECURITY_API_KEY="your-security-api-key"
   export QUALITY_API_KEY="your-quality-api-key"
   export DEPS_API_KEY="your-deps-api-key"
   ```

2. Start Claude Code in the project directory where your `.mcp.json` file is located.

3. Try using your analysis system:
   ```
   Use the architecture-analyzer agent to analyze this repository's structure and dependencies.
   ```

4. Claude should use the appropriate subagent and MCP connections to provide comprehensive analysis.

## Understanding Subagent-MCP Integration

### Analysis Orchestration
1. Subagents provide specialized analysis expertise
2. MCP connects to external services for additional insights
3. Skills guide the integration process
4. Combined results create comprehensive analysis

### Data Integration
- Local analysis provides detailed code insights
- External services provide objective metrics
- Skills ensure consistent result integration
- Final analysis combines all perspectives

### Quality Enhancement
- Multiple analysis sources improve accuracy
- Cross-validation reduces false positives
- Comprehensive coverage of all aspects
- Actionable recommendations from combined insights

## Real-World Applications

### Security Operations
- Automated security scanning of repositories
- Continuous security monitoring
- Vulnerability management
- Compliance checking

### Code Quality Management
- Automated quality gates in CI/CD
- Technical debt tracking
- Code review assistance
- Refactoring prioritization

### Architecture Management
- Architecture compliance checking
- Technology modernization planning
- Dependency management
- Scalability assessment

## Extending the Project

Consider enhancing your repo analyzer with:

1. **Additional Analysis Types**: Create subagents for performance, accessibility, or other concerns
2. **Advanced Reporting**: Add trend analysis and predictive metrics
3. **Integration with DevOps**: Connect to actual CI/CD and issue tracking systems
4. **Custom Rules**: Allow organization-specific analysis rules

## Next Steps

After completing this project, you'll understand how to combine subagents with MCP for comprehensive analysis systems. You can:
- Create similar analysis systems for other domains
- Combine all three components (skills, subagents, MCP) for more sophisticated workflows
- Implement automated analysis pipelines in your development process

In the next project, you'll create a custom MCP tool set that combines MCP with skills for guided usage.