// Tests for the PR generator functionality

const { generatePRTemplate } = require('../src/pr-generator');

describe('PR Generator', () => {
    test('should generate a proper PR template', () => {
        const title = "Add JWT authentication";
        const description = { summary: "Add JWT-based auth" };
        const changes = ["Add middleware", "Create service"];
        const testing = ["Test auth flow", "Test invalid tokens"];
        const reviewerNotes = ["Check expiration logic", "Related to #123"];

        const result = generatePRTemplate(title, description, changes, testing, reviewerNotes);

        expect(result.title).toBe(title);
        expect(result.description.summary).toBe(description.summary);
        expect(result.description.changesMade).toEqual(changes);
        expect(result.checklist).toContain("All tests pass");
    });
});