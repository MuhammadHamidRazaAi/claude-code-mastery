// Tests for GitHub API Client

const { GitHubAPIClient } = require('../src/github-api-client');

// Mock fetch responses
global.fetch = jest.fn();

describe('GitHubAPIClient', () => {
    let client;

    beforeEach(() => {
        client = new GitHubAPIClient('test-token');
        fetch.mockClear();
    });

    test('should fetch PR details successfully', async () => {
        const mockPRData = {
            title: 'Test PR',
            user: { login: 'test-user' }
        };

        fetch.mockResolvedValue({
            ok: true,
            json: async () => mockPRData
        });

        const result = await client.getPRDetails('owner', 'repo', 1);

        expect(fetch).toHaveBeenCalledWith(
            'https://api.github.com/repos/owner/repo/pulls/1',
            {
                headers: {
                    'Authorization': 'Bearer test-token',
                    'Accept': 'application/vnd.github.v3+json'
                }
            }
        );
        expect(result).toEqual(mockPRData);
    });

    test('should handle API errors', async () => {
        fetch.mockResolvedValue({
            ok: false,
            status: 404
        });

        await expect(
            client.getPRDetails('owner', 'repo', 999)
        ).rejects.toThrow('GitHub API request failed: 404');
    });
});