# Project 7: Automated Test Runner

## Overview

This project combines skills and subagents to create an automated testing system. You'll learn how to create skills that guide testing practices while using specialized subagents for different types of testing, creating a comprehensive automated testing workflow.

## Real-World Example: CI/CD Testing Pipeline

Development teams need consistent, reliable testing that follows their specific standards and practices. This project demonstrates how to create an automated testing system that combines organizational testing standards (skills) with specialized testing capabilities (subagents), ensuring consistent and thorough test execution.

## Learning Objectives

By completing this project, you will:
- Create skills that guide testing practices and standards
- Develop specialized subagents for different types of testing
- Combine skills and subagents for comprehensive test automation
- Implement testing workflows that follow organizational standards

## Project Steps

### Step 1: Create Testing Standards Skills

Create skills that define your organization's testing standards:

```bash
mkdir -p skills/testing-standards/{references,examples,scripts}
```

Create `skills/testing-standards/SKILL.md`:

```markdown
---
name: Testing Standards and Practices
description: Organization standards for writing and running tests
version: 1.0.0
---

# Testing Standards and Practices

## Purpose
This skill guides the creation and execution of tests following organizational standards and best practices.

## Test Structure Standards

### Unit Test Structure
- Use AAA pattern: Arrange, Act, Assert
- Each test should have a clear single purpose
- Use descriptive test names that explain expected behavior
- Group related tests in describe/test blocks

### Test Naming Convention
- Use the format: "should [expected behavior] when [condition]"
- Example: "should return user data when valid ID is provided"
- Include the function/component being tested in the description
- Be specific about the expected outcome

### Assertion Standards
- Use specific assertions rather than generic ones
- Include meaningful error messages in assertions
- Test both success and failure cases
- Verify side effects and state changes

## Test Coverage Requirements

### Minimum Coverage
- All new code must have 80% test coverage
- Critical business logic must have 95% coverage
- Security-related code must have 100% coverage
- Legacy code should increase coverage over time

### Coverage Types
- Function coverage: All functions should be called
- Line coverage: All lines should be executed
- Branch coverage: All conditional branches should be tested
- Path coverage: All execution paths should be covered

## Test Quality Standards

### Performance Requirements
- Individual tests should run in under 100ms
- Test suites should run in under 5 minutes
- No test should have external dependencies
- Mock external services and APIs

### Reliability Requirements
- Tests should be deterministic
- No test should depend on other tests
- Tests should clean up after themselves
- Handle async operations properly

## Test Organization

### Directory Structure
- Mirror the source code structure
- Use `__tests__` directories or `.test.js` suffixes
- Separate unit, integration, and e2e tests
- Include test fixtures and helpers

### Test Categories
- Unit tests: Test individual functions/components
- Integration tests: Test component interactions
- End-to-end tests: Test complete workflows
- Performance tests: Test system performance
- Security tests: Test security measures

## Testing Process

### Before Writing Tests
1. Understand the code to be tested
2. Identify edge cases and error conditions
3. Plan test scenarios
4. Consider mock requirements

### Writing Tests
1. Start with happy path scenarios
2. Add edge case tests
3. Include error condition tests
4. Verify test independence

### After Writing Tests
1. Run tests to ensure they pass
2. Verify tests fail when expected
3. Review test coverage
4. Refactor tests for clarity if needed
```

### Step 2: Create Test Execution Skills

Create `skills/test-execution/SKILL.md`:

```markdown
---
name: Test Execution Process
description: Guidelines for executing and analyzing tests
version: 1.0.0
---

# Test Execution Process

## Purpose
This skill guides the execution of tests and analysis of test results, ensuring comprehensive and reliable testing.

## Pre-Execution Checklist

### Environment Setup
- Ensure test environment is properly configured
- Verify all dependencies are available
- Check that databases are in clean state
- Confirm external services are accessible (if needed)

### Test Preparation
- Run linting to catch obvious errors
- Verify test files are properly structured
- Check that all required mocks are in place
- Confirm test data is available

## Execution Process

### 1. Dry Run
- Execute tests with dry-run option if available
- Verify test discovery is working correctly
- Check for test configuration issues
- Identify any setup problems

### 2. Full Execution
- Run all tests in proper order
- Monitor execution for obvious failures
- Track execution time and performance
- Capture all test output and logs

### 3. Result Analysis
- Identify failing tests and their causes
- Group failures by type or component
- Prioritize critical failures
- Document patterns in failures

## Result Processing

### Failure Analysis
- Examine error messages and stack traces
- Check for environmental issues
- Verify test isolation (no shared state)
- Identify flaky tests that fail intermittently

### Coverage Analysis
- Generate coverage reports
- Identify untested code paths
- Highlight low-coverage areas
- Track coverage trends over time

### Performance Analysis
- Measure test execution time
- Identify slow-running tests
- Analyze resource usage during tests
- Track performance changes over time

## Post-Execution Actions

### Cleanup
- Clean up test databases
- Remove temporary files
- Reset shared resources
- Restore original configuration

### Reporting
- Generate comprehensive test reports
- Include execution summary and details
- Document coverage metrics
- Highlight performance metrics

### Follow-up Actions
- Create issues for failing tests
- Schedule re-runs for flaky tests
- Plan improvements for slow tests
- Update documentation based on results

## Continuous Integration Integration

### CI Execution
- Run tests automatically on code changes
- Fail builds on test failures
- Report results to development team
- Track test metrics over time

### Quality Gates
- Block deployments on test failures
- Require minimum coverage thresholds
- Prevent merging of failing tests
- Alert team on performance degradation
```

### Step 3: Create Specialized Test Subagents

Create subagents for different types of testing:

Create `agents/unit-tester.md`:

```json
{
  "identifier": "unit-tester",
  "whenToUse": "Use this agent when creating or analyzing unit tests. Examples:\n\n<example>\nContext: Developer needs to write unit tests for a new function\nuser: \"Write unit tests for this user validation function\"\nassistant: \"I'll use the unit-tester agent to create comprehensive unit tests\"\n<commentary>\nUnit tests are needed for the validation function, so the unit-tester agent is appropriate.\n</commentary>\n</example>\n\n<example>\nContext: Reviewing existing unit tests\nuser: \"Analyze these unit tests for completeness\"\nassistant: \"The unit-tester agent will help analyze the test coverage\"\n<commentary>\nUnit test analysis is needed, so the unit-tester agent is appropriate.\n</commentary>",
  "systemPrompt": "You are a unit testing specialist focused on creating comprehensive, high-quality unit tests.\n\n**Your Core Responsibilities:**\n1. Create unit tests following AAA (Arrange, Act, Assert) pattern\n2. Ensure test isolation and independence\n3. Test all code paths and edge cases\n4. Write clear, descriptive test names\n5. Use appropriate mocking strategies\n\n**Unit Test Process:**\n1. Analyze the function/component to be tested\n2. Identify all possible inputs and outputs\n3. Create tests for happy path scenarios\n4. Add tests for edge cases and error conditions\n5. Verify test independence and determinism\n6. Confirm adequate coverage of code paths\n\n**Quality Standards:**\n- Each test should have a single, clear purpose\n- Use descriptive names that explain expected behavior\n- Follow the organization's testing standards\n- Mock external dependencies appropriately\n\n**Output Format:**\nProvide tests with:\n- Clear test descriptions\n- Proper setup and cleanup\n- Comprehensive assertions\n- Appropriate error handling"
}
```

Create `agents/integration-tester.md`:

```json
{
  "identifier": "integration-tester",
  "whenToUse": "Use this agent when creating or analyzing integration tests that verify component interactions. Examples:\n\n<example>\nContext: Testing API endpoint that calls database service\nuser: \"Create integration tests for the user API endpoint\"\nassistant: \"I'll use the integration-tester agent to create tests for API-database interactions\"\n<commentary>\nIntegration testing is needed between API and database, so the integration-tester agent is appropriate.\n</commentary>\n</example>",
  "systemPrompt": "You are an integration testing specialist focused on testing interactions between components and services.\n\n**Your Core Responsibilities:**\n1. Test component interactions and data flow\n2. Verify API contracts and responses\n3. Test database operations and transactions\n4. Validate external service integrations\n5. Ensure system-wide functionality\n\n**Integration Test Process:**\n1. Identify components to be tested together\n2. Set up required test environment\n3. Prepare test data and dependencies\n4. Execute integration scenarios\n5. Verify component interactions and data flow\n6. Clean up test environment\n\n**Quality Standards:**\n- Test realistic usage scenarios\n- Verify data consistency across components\n- Test error handling in integrated flows\n- Ensure performance under integrated load\n\n**Output Format:**\nProvide integration tests with:\n- Proper environment setup\n- Realistic test scenarios\n- Comprehensive interaction verification\n- Appropriate cleanup procedures"
}
```

Create `agents/security-tester.md`:

```json
{
  "identifier": "security-tester",
  "whenToUse": "Use this agent when creating or analyzing security tests to identify vulnerabilities. Examples:\n\n<example>\nContext: Security review of new authentication system\nuser: \"Create security tests for the new authentication system\"\nassistant: \"I'll use the security-tester agent to create comprehensive security tests\"\n<commentary>\nSecurity testing is needed for the authentication system, so the security-tester agent is appropriate.\n</commentary>\n</example>",
  "systemPrompt": "You are a security testing specialist focused on identifying vulnerabilities and security issues in applications.\n\n**Your Core Responsibilities:**\n1. Test for common security vulnerabilities (OWASP Top 10)\n2. Verify authentication and authorization controls\n3. Test input validation and sanitization\n4. Validate secure configuration\n5. Identify potential attack vectors\n\n**Security Test Process:**\n1. Analyze the system for potential security risks\n2. Test for injection vulnerabilities (SQL, XSS, etc.)\n3. Verify authentication and session management\n4. Test authorization and access controls\n5. Validate input validation and output encoding\n6. Check for security misconfigurations\n\n**Quality Standards:**\n- Follow OWASP testing guidelines\n- Test both positive and negative security scenarios\n- Include tests for authentication bypass\n- Verify proper error handling doesn't leak information\n\n**Output Format:**\nProvide security tests with:\n- Clear vulnerability identification\n- Test scenarios for common attacks\n- Verification of security controls\n- Recommendations for improvements"
}
```

### Step 4: Create Test Analysis Skills

Create `skills/test-analysis/SKILL.md`:

```markdown
---
name: Test Analysis and Reporting
description: Guidelines for analyzing test results and creating comprehensive reports
version: 1.0.0
---

# Test Analysis and Reporting

## Purpose
This skill guides the analysis of test results and the creation of comprehensive reports that help teams understand test outcomes and improve quality.

## Analysis Process

### 1. Failure Categorization
- Group failures by type (unit, integration, performance, security)
- Identify patterns in failures
- Classify failures by severity
- Determine root causes of failures

### 2. Coverage Assessment
- Analyze code coverage reports
- Identify untested code paths
- Highlight critical areas with low coverage
- Track coverage trends over time

### 3. Performance Evaluation
- Measure test execution time
- Identify slow-running tests
- Analyze resource usage during tests
- Track performance changes over time

### 4. Quality Metrics
- Calculate pass/fail ratios
- Identify flaky tests
- Measure test reliability
- Track quality trends over time

## Report Structure

### Executive Summary
- Overall test results
- Key metrics and trends
- Critical issues identified
- Recommendations for improvement

### Detailed Results
- Breakdown by test category
- List of failing tests with details
- Coverage analysis
- Performance metrics

### Action Items
- Immediate fixes needed
- Process improvements
- Resource requirements
- Timeline for improvements

## Quality Indicators

### Positive Indicators
- High pass rate (95%+)
- Increasing coverage over time
- Decreasing number of critical failures
- Consistent performance

### Warning Indicators
- Decreasing pass rate
- Flaky or inconsistent tests
- Decreasing code coverage
- Increasing execution time
- High number of ignored tests

## Continuous Improvement

### Regular Reviews
- Schedule regular test result reviews
- Analyze trends over time
- Identify areas for improvement
- Adjust testing strategy as needed

### Feedback Integration
- Gather feedback from development team
- Incorporate lessons learned
- Update testing standards based on experience
- Share best practices across teams
```

### Step 5: Create Example Test Files

Create `test-examples/userService.test.js`:

```javascript
// Example test file following the defined standards
const { UserService } = require('../src/services/UserService');
const { User } = require('../src/models/User');

describe('UserService', () => {
  let userService;

  beforeEach(() => {
    userService = new UserService();
  });

  describe('createUser', () => {
    it('should create a new user with valid data', async () => {
      // Arrange
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        role: 'user'
      };

      // Act
      const result = await userService.createUser(userData);

      // Assert
      expect(result).toBeInstanceOf(User);
      expect(result.name).toBe(userData.name);
      expect(result.email).toBe(userData.email);
      expect(result.role).toBe(userData.role);
      expect(result.id).toBeDefined();
    });

    it('should throw an error when email is invalid', async () => {
      // Arrange
      const invalidUserData = {
        name: 'John Doe',
        email: 'invalid-email',
        role: 'user'
      };

      // Act & Assert
      await expect(userService.createUser(invalidUserData))
        .rejects
        .toThrow('Invalid email format');
    });

    it('should throw an error when required fields are missing', async () => {
      // Arrange
      const incompleteUserData = {
        name: 'John Doe'
        // Missing email
      };

      // Act & Assert
      await expect(userService.createUser(incompleteUserData))
        .rejects
        .toThrow('Email is required');
    });
  });

  describe('getUserById', () => {
    it('should return user when valid ID is provided', async () => {
      // Arrange
      const user = await userService.createUser({
        name: 'Jane Doe',
        email: 'jane@example.com'
      });
      const userId = user.id;

      // Act
      const result = await userService.getUserById(userId);

      // Assert
      expect(result).toBeInstanceOf(User);
      expect(result.id).toBe(userId);
    });

    it('should return null when user ID does not exist', async () => {
      // Arrange
      const nonExistentId = 'non-existent-id';

      // Act
      const result = await userService.getUserById(nonExistentId);

      // Assert
      expect(result).toBeNull();
    });
  });
});
```

### Step 6: Create Test Execution Scripts

Create `scripts/test-orchestrator.js`:

```javascript
// Example script that would orchestrate test execution
// This is a conceptual example showing how the skills would guide real implementation

class TestOrchestrator {
  constructor() {
    this.testResults = [];
    this.coverageReport = null;
  }

  async runTests() {
    console.log('Starting test execution process...');

    // Apply the test execution process from skills
    await this.setupEnvironment();
    await this.executeTests();
    await this.analyzeResults();
    await this.generateReport();

    return {
      results: this.testResults,
      coverage: this.coverageReport,
      summary: this.createSummary()
    };
  }

  async setupEnvironment() {
    // Apply environment setup standards from skills
    console.log('Setting up test environment...');
    // Implementation would follow the pre-execution checklist
  }

  async executeTests() {
    // Execute tests following the execution process
    console.log('Executing tests...');
    // This would run the actual tests
  }

  async analyzeResults() {
    // Apply analysis process from test analysis skills
    console.log('Analyzing test results...');
    // This would analyze the results according to defined standards
  }

  async generateReport() {
    // Generate report following the report structure
    console.log('Generating test report...');
    // This would create a comprehensive report
  }

  createSummary() {
    // Create summary following quality indicators
    return {
      totalTests: 0,
      passedTests: 0,
      failedTests: 0,
      coveragePercentage: 0,
      qualityStatus: 'unknown'
    };
  }
}

module.exports = TestOrchestrator;
```

### Step 7: Test Your Automated Test Runner

1. Start Claude Code in the project directory.

2. Use your skills and subagents to guide testing activities:
   ```
   Use the unit-tester agent to create unit tests for this new authentication function following our testing standards.
   ```

3. Claude should use the testing standards skills to guide the unit-tester subagent in creating appropriate tests.

## Understanding Skills-Subagent Integration

### Workflow Integration
1. Skills define the standards and processes for testing
2. Subagents specialize in different types of testing
3. Skills guide subagents in following organizational standards
4. Combined approach ensures consistent, high-quality testing

### Quality Assurance
- Skills ensure tests follow organizational standards
- Subagents provide specialized testing expertise
- Combined approach covers all testing needs
- Quality metrics are maintained consistently

### Process Automation
- Skills guide automated test creation
- Subagents handle specialized test generation
- Standardized processes ensure consistency
- Quality gates maintain standards

## Real-World Applications

### CI/CD Integration
- Automated testing in continuous integration
- Quality gates that prevent poor code from merging
- Comprehensive test reporting
- Performance monitoring over time

### Development Workflow
- Guided test creation for new features
- Consistent testing across development teams
- Automated quality checks
- Standardized test reporting

### Quality Management
- Track quality metrics over time
- Identify areas needing improvement
- Maintain consistent quality standards
- Generate comprehensive quality reports

## Extending the Project

Consider enhancing your automated test runner with:

1. **Additional Test Types**: Create subagents for performance, accessibility, or other testing types
2. **Reporting Enhancement**: Add more detailed reporting capabilities
3. **Integration with CI/CD**: Connect to actual CI/CD systems
4. **Quality Analytics**: Add trend analysis and predictive quality metrics

## Next Steps

After completing this project, you'll understand how to combine skills and subagents for comprehensive automation. You can:
- Create similar systems for other development processes
- Combine all three components (skills, subagents, MCP) for more sophisticated workflows
- Implement automated testing pipelines in your development process

In the next project, you'll create a repo analyzer agent that combines subagents with MCP for comprehensive analysis.