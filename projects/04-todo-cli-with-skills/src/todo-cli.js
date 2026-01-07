#!/usr/bin/env node

// Simple Todo CLI Application

const fs = require('fs').promises;
const path = require('path');

class TodoCLI {
    constructor() {
        this.todosFile = path.join(process.cwd(), 'todos.json');
    }

    async loadTodos() {
        try {
            const data = await fs.readFile(this.todosFile, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            // If file doesn't exist, return empty array
            return [];
        }
    }

    async saveTodos(todos) {
        await fs.writeFile(this.todosFile, JSON.stringify(todos, null, 2));
    }

    async addTodo(description, priority = 'medium', category = 'task') {
        const todos = await this.loadTodos();
        const newTodo = {
            id: Date.now(),
            description,
            priority,
            category,
            status: 'todo',
            createdAt: new Date().toISOString(),
            completedAt: null
        };

        todos.push(newTodo);
        await this.saveTodos(todos);

        console.log(`✅ Added todo: "${description}" (Priority: ${priority}, Category: ${category})`);
        return newTodo;
    }

    async listTodos(filter = null) {
        const todos = await this.loadTodos();
        let filteredTodos = todos;

        if (filter) {
            filteredTodos = todos.filter(todo =>
                todo.status === filter ||
                todo.priority === filter ||
                todo.category === filter
            );
        }

        if (filteredTodos.length === 0) {
            console.log('No todos found.');
            return;
        }

        console.log('\n📋 Todo List:');
        filteredTodos.forEach(todo => {
            const statusIcon = todo.status === 'done' ? '✅' : '⏳';
            console.log(`${statusIcon} [${todo.id}] ${todo.description}`);
            console.log(`   Priority: ${todo.priority} | Category: ${todo.category} | Status: ${todo.status}`);
            console.log('');
        });
    }

    async completeTodo(id) {
        const todos = await this.loadTodos();
        const todo = todos.find(t => t.id == id);

        if (!todo) {
            console.log(`❌ Todo with ID ${id} not found.`);
            return;
        }

        todo.status = 'done';
        todo.completedAt = new Date().toISOString();
        await this.saveTodos(todos);

        console.log(`✅ Completed todo: "${todo.description}"`);
    }

    async deleteTodo(id) {
        const todos = await this.loadTodos();
        const index = todos.findIndex(t => t.id == id);

        if (index === -1) {
            console.log(`❌ Todo with ID ${id} not found.`);
            return;
        }

        const deletedTodo = todos.splice(index, 1)[0];
        await this.saveTodos(todos);

        console.log(`🗑️  Deleted todo: "${deletedTodo.description}"`);
    }
}

// Command line interface
async function main() {
    const cli = new TodoCLI();
    const args = process.argv.slice(2);

    if (args.length === 0) {
        console.log('Todo CLI - Command line todo manager');
        console.log('Usage:');
        console.log('  add "<description>" [priority] [category] - Add a new todo');
        console.log('  list [filter] - List all todos (optional: todo, done, high, medium, low, bug, feature)');
        console.log('  complete <id> - Mark a todo as complete');
        console.log('  delete <id> - Delete a todo');
        return;
    }

    const command = args[0].toLowerCase();

    switch (command) {
        case 'add':
            if (args.length < 2) {
                console.log('Usage: add "<description>" [priority] [category]');
                break;
            }
            const description = args[1];
            const priority = args[2] || 'medium';
            const category = args[3] || 'task';
            await cli.addTodo(description, priority, category);
            break;

        case 'list':
            const filter = args[1] || null;
            await cli.listTodos(filter);
            break;

        case 'complete':
            if (args.length < 2) {
                console.log('Usage: complete <id>');
                break;
            }
            await cli.completeTodo(args[1]);
            break;

        case 'delete':
            if (args.length < 2) {
                console.log('Usage: delete <id>');
                break;
            }
            await cli.deleteTodo(args[1]);
            break;

        default:
            console.log(`Unknown command: ${command}`);
            break;
    }
}

// Run the CLI if this file is executed directly
if (require.main === module) {
    main().catch(console.error);
}

module.exports = TodoCLI;