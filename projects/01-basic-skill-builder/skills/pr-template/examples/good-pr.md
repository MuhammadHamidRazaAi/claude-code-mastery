# Example: Good Pull Request

## Title: Add JWT authentication for API endpoints

## Description:
### Summary
This PR adds JWT-based authentication to protect our API endpoints. The changes ensure that only authenticated users can access protected resources.

### Changes Made
- Added JWT middleware for authentication
- Created authentication service for token generation
- Updated API routes to require authentication
- Added tests for authentication flow

### Testing
- Verified authentication flow works correctly
- Tested invalid token handling
- Confirmed unauthenticated requests are rejected
- Ran security scan to ensure no vulnerabilities

### Reviewer Notes
- Pay special attention to the token expiration logic
- The password hashing implementation should be reviewed for security
- Related to issue #123