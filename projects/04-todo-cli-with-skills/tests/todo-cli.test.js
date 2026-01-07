// Tests for Todo CLI

const TodoCLI = require('../src/todo-cli');
const fs = require('fs').promises;
const path = require('path');

describe('TodoCLI', () => {
    let cli;
    let testFile;

    beforeEach(async () => {
        // Create a temporary file for testing
        testFile = path.join(__dirname, 'test-todos.json');
        cli = new TodoCLI();
        cli.todosFile = testFile;

        // Ensure clean state
        try {
            await fs.unlink(testFile);
        } catch (err) {
            // File doesn't exist, which is fine
        }
    });

    afterEach(async () => {
        // Clean up test file
        try {
            await fs.unlink(testFile);
        } catch (err) {
            // Ignore cleanup errors
        }
    });

    test('should add a new todo', async () => {
        const description = 'Test todo item';
        const todo = await cli.addTodo(description);

        expect(todo.description).toBe(description);
        expect(todo.priority).toBe('medium');
        expect(todo.status).toBe('todo');
    });

    test('should list todos', async () => {
        await cli.addTodo('First todo');
        await cli.addTodo('Second todo');

        // We can't directly test console output easily, so we'll test the underlying functionality
        const todos = await cli.loadTodos();
        expect(todos.length).toBe(2);
    });

    test('should complete a todo', async () => {
        const todo = await cli.addTodo('Todo to complete');
        const todoId = todo.id;

        await cli.completeTodo(todoId);

        const todos = await cli.loadTodos();
        const completedTodo = todos.find(t => t.id === todoId);
        expect(completedTodo.status).toBe('done');
    });

    test('should delete a todo', async () => {
        const todo = await cli.addTodo('Todo to delete');
        const todoId = todo.id;

        await cli.deleteTodo(todoId);

        const todos = await cli.loadTodos();
        const deletedTodo = todos.find(t => t.id === todoId);
        expect(deletedTodo).toBeUndefined();
    });
});