// GitHub API Client for MCP integration

class GitHubAPIClient {
    constructor(token) {
        this.token = token;
        this.baseURL = 'https://api.github.com';
    }

    async getPRDetails(owner, repo, prNumber) {
        const response = await fetch(
            `${this.baseURL}/repos/${owner}/${repo}/pulls/${prNumber}`,
            {
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                    'Accept': 'application/vnd.github.v3+json'
                }
            }
        );

        if (!response.ok) {
            throw new Error(`GitHub API request failed: ${response.status}`);
        }

        return await response.json();
    }

    async getPRComments(owner, repo, prNumber) {
        const response = await fetch(
            `${this.baseURL}/repos/${owner}/${repo}/pulls/${prNumber}/comments`,
            {
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                    'Accept': 'application/vnd.github.v3+json'
                }
            }
        );

        if (!response.ok) {
            throw new Error(`GitHub API request failed: ${response.status}`);
        }

        return await response.json();
    }

    async getIssues(owner, repo) {
        const response = await fetch(
            `${this.baseURL}/repos/${owner}/${repo}/issues`,
            {
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                    'Accept': 'application/vnd.github.v3+json'
                }
            }
        );

        if (!response.ok) {
            throw new Error(`GitHub API request failed: ${response.status}`);
        }

        return await response.json();
    }
}

// Example usage
async function reviewPR(owner, repo, prNumber) {
    const client = new GitHubAPIClient(process.env.GITHUB_TOKEN);

    try {
        const prDetails = await client.getPRDetails(owner, repo, prNumber);
        const comments = await client.getPRComments(owner, repo, prNumber);

        console.log(`PR Title: ${prDetails.title}`);
        console.log(`PR Author: ${prDetails.user.login}`);
        console.log(`Comments: ${comments.length}`);

        return {
            prDetails,
            comments
        };
    } catch (error) {
        console.error('Error fetching PR details:', error);
    }
}

module.exports = { GitHubAPIClient, reviewPR };