# Appendix B: Troubleshooting Common Issues

## Overview
This appendix provides solutions to common issues developers encounter when using Claude Code, including problems with skills, subagents, MCP, and general functionality.

## Getting Started Issues

### Claude Code Won't Start
**Symptoms**: Claude Code fails to start or shows connection errors
**Solutions**:
1. Check Claude API key configuration:
   ```
   /login
   ```
2. Verify network connectivity
3. Check Claude Code installation:
   ```
   /status
   ```
4. Run system health check:
   ```
   /doctor
   ```

### Authentication Issues
**Symptoms**: API key errors, authentication failures
**Solutions**:
1. Re-authenticate:
   ```
   /login
   ```
2. Verify API key has proper permissions
3. Check Claude Code configuration:
   ```
   /config
   ```
4. Ensure API key hasn't expired

## Context Management Issues

### Context Too Large
**Symptoms**: Claude stops responding or shows context limit errors
**Solutions**:
1. Check current context status:
   ```
   /status
   ```
2. Remove unnecessary context:
   ```
   /clear
   ```
3. Use conversation compaction:
   ```
   /compact
   ```
4. Restart session if needed:
   ```
   /exit
   ```

### File Not Found in Context
**Symptoms**: Claude says it can't find files you know exist
**Solutions**:
1. Initialize project context:
   ```
   /init
   ```
2. Check project setup:
   ```
   /status
   ```
3. Ensure Claude Code is in the correct directory
4. Verify project structure is properly recognized

## Skills-Related Issues

### Skill Not Being Used
**Symptoms**: Claude doesn't apply a skill you've created
**Solutions**:
1. Verify skill file structure:
   - Check YAML frontmatter is properly formatted
   - Ensure skill file has proper name and location
   - Verify the skill is in the correct directory
2. Check skill description matches usage context
3. Ensure skill file is valid markdown format
4. Claude Code automatically recognizes skills in the proper directory structure

### Skill Syntax Errors
**Symptoms**: Claude shows errors when trying to use skills
**Solutions**:
1. Verify YAML frontmatter syntax:
   - Ensure proper `---` delimiters
   - Check for proper indentation
   - Verify all required fields are present
2. Check for markdown formatting issues
3. Validate the skill file is properly saved

### Skill Not Triggering
**Symptoms**: Claude should use a skill but doesn't
**Solutions**:
1. Review skill description for clarity
2. Ensure the description matches when the skill should be used
3. Test with more specific prompts that align with skill description
4. Check if multiple skills conflict with each other

## Subagent Issues

### Subagent Not Starting
**Symptoms**: Claude fails to spawn a subagent
**Solutions**:
1. Verify subagent configuration file:
   - Check JSON syntax is valid
   - Ensure identifier is properly formatted
   - Verify systemPrompt is complete
2. Check agent file location and naming
3. Claude Code manages subagents automatically
4. Look for error messages in Claude output

### Subagent Not Responding
**Symptoms**: Subagent starts but doesn't respond or seems stuck
**Solutions**:
1. Check if subagent has proper permissions
2. Verify subagent system prompt is clear and actionable
3. Ensure subagent isn't waiting for external resources
4. Try simplifying the request to the subagent

### Subagent Performance Issues
**Symptoms**: Subagent is slow or consumes excessive resources
**Solutions**:
1. Review subagent system prompt for clarity
2. Ensure subagent has specific, achievable goals
3. Check if subagent is trying to do too much
4. Consider breaking complex tasks into smaller steps

## MCP (Model Context Protocol) Issues

### MCP Connection Failures
**Symptoms**: MCP services fail to connect or show connection errors
**Solutions**:
1. Check MCP configuration file syntax:
   ```json
   {
     "service-name": {
       "type": "http",
       "url": "https://api.example.com",
       "headers": {
         "Authorization": "Bearer ${API_KEY}"
       }
     }
   }
   ```
2. Verify environment variables are set properly
3. Check network connectivity to external services
4. Use `/mcp` to check MCP service status

### MCP Authentication Errors
**Symptoms**: MCP services return 401 or 403 errors
**Solutions**:
1. Verify API keys and tokens are correct
2. Check that environment variables are properly set
3. Ensure API keys have necessary permissions
4. Verify header format in MCP configuration
5. Test external service access independently

### MCP Performance Issues
**Symptoms**: MCP calls are slow or timeout
**Solutions**:
1. Check external service response times independently
2. Verify network connectivity and bandwidth
3. Add timeout and retry configurations to MCP:
   ```json
   {
     "service": {
       "type": "http",
       "url": "https://api.example.com",
       "timeout": 30000,
       "retry": {
         "maxAttempts": 3,
         "backoff": "exponential"
       }
     }
   }
   ```
4. Consider implementing caching for frequently accessed data

## Command Issues

### Commands Not Recognized
**Symptoms**: Claude doesn't recognize slash commands
**Solutions**:
1. Ensure command starts with `/` (forward slash)
2. Check command spelling against reference
3. Verify Claude Code is in active session
4. Try `/help` to see available commands

### File Operations Fail
**Symptoms**: Read, write, or search operations fail
**Solutions**:
1. Check if Claude Code has proper file access permissions
2. Verify file paths are correct
3. Ensure sufficient disk space
4. Check for file locks or other processes using the file

## Integration Issues

### Skills and MCP Not Working Together
**Symptoms**: MCP connections don't work when initiated from skills
**Solutions**:
1. Verify MCP configuration is properly loaded
2. Check that environment variables are available during skill execution
3. Ensure skill instructions properly reference MCP tools
4. Test MCP connection independently before using in skill

### Subagents and Skills Conflicts
**Symptoms**: Subagents don't follow skill guidelines
**Solutions**:
1. Review subagent system prompt for conflicts with skills
2. Ensure subagent has clear instructions about when to use skills
3. Consider explicitly calling skills from within subagent prompts
4. Test subagent behavior with and without skills

## Performance Issues

### Slow Response Times
**Symptoms**: Claude takes too long to respond
**Solutions**:
1. Reduce conversation length with `/compact`
2. Clear unnecessary context with `/clear`
3. Simplify requests to be more specific
4. Check network connectivity for MCP operations
5. Verify system resources (CPU, memory)

### High Memory Usage
**Symptoms**: System becomes sluggish or Claude shows memory errors
**Solutions**:
1. Clear unnecessary context:
   ```
   /clear
   ```
2. Compact conversation history:
   ```
   /compact
   ```
3. Close other applications to free memory
4. Consider restarting Claude Code session

### Network-Related Delays
**Symptoms**: MCP operations are slow or fail due to network
**Solutions**:
1. Check internet connectivity
2. Test external service accessibility independently
3. Consider using local alternatives for MCP services
4. Implement caching for frequently accessed external data

## Security Issues

### Credential Exposure Warnings
**Symptoms**: Security warnings about exposed credentials
**Solutions**:
1. Never hardcode credentials in configuration files
2. Use environment variables for all sensitive information
3. Verify `.mcp.json` files don't contain hardcoded keys
4. Check that environment variables are properly set

### Permission Errors
**Symptoms**: Permission denied errors when accessing files or services
**Solutions**:
1. Check Claude Code permissions:
   ```
   /permissions
   ```
2. Verify API keys have proper permissions
3. Ensure Claude Code has necessary system permissions
4. Check MCP service permissions and access controls

## Debugging Strategies

### Enable Verbose Output
For detailed debugging information:
```
/doctor
```

### Check System Health
Regular health checks:
```
/doctor
/status
```

### Review Logs
Check Claude Code logs for detailed error information:
1. Look for error messages in Claude output
2. Check system logs if available
3. Use `/doctor` for diagnostics
4. Review MCP server logs if running custom servers

### Isolate Issues
To identify specific problems:
1. Test components individually (skills, subagents, MCP)
2. Use minimal configurations to identify issues
3. Gradually add complexity to isolate problems
4. Test with simple, known-good examples

## Preventive Measures

### Regular Maintenance
1. Keep Claude Code updated:
   ```
   npm update -g @anthropic-ai/code
   ```
2. Regularly review and clean up skills
3. Monitor MCP service health
4. Keep dependencies up to date

### Best Practices to Avoid Issues
1. Use proper file structure for skills and agents
2. Follow configuration best practices
3. Implement proper error handling
4. Use environment variables for sensitive data
5. Test configurations before deployment

## Getting Help

### When Issues Persist
1. Use `/doctor` for system diagnostics
2. Check Claude Code documentation
3. Review configuration files carefully
4. Test with minimal examples
5. Seek help from Claude Code community

### Useful Diagnostic Commands
```
/doctor
/status
/permissions
/mcp
```

This troubleshooting guide covers the most common issues you'll encounter with Claude Code. When facing problems not covered here, remember to break down complex issues into smaller parts and test components individually.