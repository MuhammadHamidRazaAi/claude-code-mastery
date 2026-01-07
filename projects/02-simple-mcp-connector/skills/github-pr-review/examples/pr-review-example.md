# GitHub PR Review Example

## PR #123: Add user authentication system

### Code Quality Check
✅ Code follows established standards
✅ Proper comments for complex authentication logic
✅ Well-structured and readable

### Security Review
⚠️ Input validation needs improvement in login endpoint
✅ Authentication tokens properly handled
⚠️ Password hashing algorithm should be updated to bcrypt

### Performance Considerations
✅ Database queries are optimized
✅ No unnecessary loops in authentication flow

### Testing Verification
✅ Unit tests cover main authentication flow
⚠️ Missing tests for edge cases (invalid tokens, rate limiting)

### Documentation
✅ API endpoints documented
⚠️ Missing documentation for error responses

## MCP Data Retrieved
- PR author: john-doe
- Created: 2024-01-15
- Related issues: #120, #115
- Files changed: 8 files
- Comments: 3 from team members