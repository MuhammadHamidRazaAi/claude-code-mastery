// Documentation Generator for Code and API Documentation

class DocumentationGenerator {
    constructor() {
        this.documentationStandards = {
            api: {
                required: ['endpoint', 'description', 'parameters', 'response', 'examples'],
                format: 'markdown'
            },
            function: {
                required: ['name', 'description', 'parameters', 'returns', 'examples'],
                format: 'markdown'
            }
        };
    }

    async analyzeCode(code) {
        // Simple code analysis to extract documentation
        const functions = this.extractFunctions(code);
        const classes = this.extractClasses(code);

        return {
            functions,
            classes,
            complexity: this.estimateComplexity(code)
        };
    }

    extractFunctions(code) {
        // Simple regex to find function definitions (not comprehensive)
        const functionRegex = /function\s+(\w+)\s*\(([^)]*)\)\s*{/g;
        const arrowFunctionRegex = /(\w+)\s*=\s*\(([^)]*)\)\s*=>/g;

        const functions = [];
        let match;

        while ((match = functionRegex.exec(code)) !== null) {
            functions.push({
                name: match[1],
                parameters: match[2].split(',').map(p => p.trim()).filter(p => p),
                type: 'function'
            });
        }

        while ((match = arrowFunctionRegex.exec(code)) !== null) {
            functions.push({
                name: match[1],
                parameters: match[2].split(',').map(p => p.trim()).filter(p => p),
                type: 'arrow-function'
            });
        }

        return functions;
    }

    extractClasses(code) {
        // Simple regex to find class definitions
        const classRegex = /class\s+(\w+)\s*{/g;
        const classes = [];
        let match;

        while ((match = classRegex.exec(code)) !== null) {
            classes.push({
                name: match[1],
                methods: this.extractClassMethods(code, match[1])
            });
        }

        return classes;
    }

    extractClassMethods(code, className) {
        // Extract methods from a specific class
        const classMatch = code.match(new RegExp(`class\\s+${className}\\s*{([\\s\\S]*?)}`, 'i'));
        if (!classMatch) return [];

        const classBody = classMatch[1];
        const methodRegex = /(async\s+)?(\w+)\s*\(([^)]*)\)\s*{/g;
        const methods = [];
        let match;

        while ((match = methodRegex.exec(classBody)) !== null) {
            methods.push({
                name: match[2],
                parameters: match[3].split(',').map(p => p.trim()).filter(p => p),
                async: !!match[1]
            });
        }

        return methods;
    }

    estimateComplexity(code) {
        // Very basic complexity estimation
        const lines = code.split('\n').length;
        const functions = this.extractFunctions(code).length;
        const classes = this.extractClasses(code).length;

        return {
            lines,
            functions,
            classes,
            estimatedComplexity: lines > 100 ? 'high' : lines > 50 ? 'medium' : 'low'
        };
    }

    generateAPIDoc(endpoint, method, description, parameters = [], response = {}) {
        return {
            endpoint: `${method.toUpperCase()} ${endpoint}`,
            description,
            parameters: parameters.map(p => ({
                name: p.name,
                type: p.type || 'string',
                required: p.required !== false,
                description: p.description || ''
            })),
            response: {
                type: response.type || 'object',
                description: response.description || 'Response from the API endpoint',
                schema: response.schema || {}
            },
            examples: [],
            created: new Date().toISOString()
        };
    }

    generateFunctionDoc(name, description, parameters = [], returns = {}) {
        return {
            name,
            description,
            parameters: parameters.map(p => ({
                name: p.name,
                type: p.type || 'any',
                description: p.description || ''
            })),
            returns: {
                type: returns.type || 'void',
                description: returns.description || 'No return value'
            },
            examples: [],
            created: new Date().toISOString()
        };
    }

    async generateDocumentation(code, type = 'auto') {
        const analysis = await this.analyzeCode(code);

        const docs = {
            type: type === 'auto' ? 'mixed' : type,
            analysis,
            apiDocs: [],
            functionDocs: [],
            classDocs: [],
            generated: new Date().toISOString()
        };

        // Generate documentation based on analysis
        analysis.functions.forEach(func => {
            docs.functionDocs.push(this.generateFunctionDoc(
                func.name,
                `Function ${func.name} processes input and returns output`,
                func.parameters.map(param => ({ name: param, description: `Parameter ${param}` })),
                { type: 'any', description: 'Return value of the function' }
            ));
        });

        analysis.classes.forEach(cls => {
            docs.classDocs.push({
                name: cls.name,
                description: `Class ${cls.name} provides methods for specific functionality`,
                methods: cls.methods.map(method =>
                    this.generateFunctionDoc(
                        method.name,
                        `Method ${method.name} in class ${cls.name}`,
                        method.parameters.map(param => ({ name: param, description: `Parameter ${param}` })),
                        { type: 'any', description: 'Return value of the method' }
                    )
                )
            });
        });

        return docs;
    }

    formatAsMarkdown(docs) {
        let markdown = `# Documentation\n\n`;
        markdown += `Generated: ${docs.generated}\n\n`;

        if (docs.functionDocs.length > 0) {
            markdown += `## Functions\n\n`;
            docs.functionDocs.forEach(func => {
                markdown += `### ${func.name}\n\n`;
                markdown += `${func.description}\n\n`;

                if (func.parameters.length > 0) {
                    markdown += `**Parameters:**\n\n`;
                    func.parameters.forEach(param => {
                        markdown += `- \`${param.name}\` (${param.type}): ${param.description}\n`;
                    });
                    markdown += `\n`;
                }

                markdown += `**Returns:** ${func.returns.type} - ${func.returns.description}\n\n`;
            });
        }

        if (docs.classDocs.length > 0) {
            markdown += `## Classes\n\n`;
            docs.classDocs.forEach(cls => {
                markdown += `### ${cls.name}\n\n`;
                markdown += `${cls.description}\n\n`;

                if (cls.methods.length > 0) {
                    markdown += `**Methods:**\n\n`;
                    cls.methods.forEach(method => {
                        markdown += `#### ${method.name}\n`;
                        markdown += `${method.description}\n\n`;
                    });
                }
            });
        }

        return markdown;
    }
}

// Example usage
async function example() {
    const generator = new DocumentationGenerator();

    const sampleCode = `
        function calculateTotal(items, taxRate = 0.1) {
            return items.reduce((total, item) => total + item.price, 0) * (1 + taxRate);
        }

        class ShoppingCart {
            constructor() {
                this.items = [];
            }

            addItem(item) {
                this.items.push(item);
            }

            getTotal() {
                return this.items.reduce((total, item) => total + item.price, 0);
            }
        }
    `;

    const docs = await generator.generateDocumentation(sampleCode);
    const markdown = generator.formatAsMarkdown(docs);

    console.log('Generated Documentation:');
    console.log(markdown);
}

module.exports = { DocumentationGenerator };