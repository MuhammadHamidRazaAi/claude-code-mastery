// Tests for Subagent Framework

const { SubagentFramework } = require('../src/subagent-framework');

describe('SubagentFramework', () => {
    let framework;

    beforeEach(() => {
        framework = new SubagentFramework();
    });

    test('should register an agent successfully', () => {
        framework.registerAgent('test-agent', { config: 'test' });

        expect(framework.agents.has('test-agent')).toBe(true);
        expect(framework.agents.get('test-agent').config).toBe('test');
    });

    test('should execute registered agent', async () => {
        framework.registerAgent('code-analyzer', { type: 'analyzer' });

        const result = await framework.executeAgent('code-analyzer', 'test input');

        expect(result).toBeDefined();
    });

    test('should throw error for unregistered agent', async () => {
        await expect(
            framework.executeAgent('non-existent-agent', 'test')
        ).rejects.toThrow('Agent non-existent-agent not found');
    });

    test('should detect security issues in code', async () => {
        const codeWithEval = 'eval(userInput)';

        framework.registerAgent('code-analyzer', { type: 'analyzer' });
        const result = await framework.executeAgent('code-analyzer', codeWithEval);

        expect(result.criticalIssues).toContain("Use of eval() function detected - security risk");
    });
});