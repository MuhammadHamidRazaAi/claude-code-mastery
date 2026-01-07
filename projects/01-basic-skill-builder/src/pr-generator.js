// Simple utility function to demonstrate skills usage
// This could be a function that helps generate PR templates

function generatePRTemplate(title, description, changes, testing, reviewerNotes) {
    return {
        title: title,
        description: {
            summary: description.summary,
            changesMade: changes,
            testing: testing,
            reviewerNotes: reviewerNotes
        },
        checklist: [
            "All tests pass",
            "Security scan completed",
            "Documentation updated",
            "Related issues linked"
        ]
    };
}

// Example usage:
const pr = generatePRTemplate(
    "Add JWT authentication for API endpoints",
    {
        summary: "This PR adds JWT-based authentication to protect our API endpoints..."
    },
    [
        "Added JWT middleware for authentication",
        "Created authentication service for token generation"
    ],
    [
        "Verified authentication flow works correctly",
        "Tested invalid token handling"
    ],
    [
        "Pay special attention to the token expiration logic",
        "Related to issue #123"
    ]
);

console.log("Generated PR Template:", pr);