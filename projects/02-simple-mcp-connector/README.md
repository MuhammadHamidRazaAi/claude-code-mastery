# Project 2: Simple MCP Connector

## Overview

This project introduces you to MCP (Model Context Protocol) by creating a connector to a weather API. You'll learn how to configure MCP servers to connect Claude Code to external services, enabling Claude to access real-time data during conversations.

## Real-World Example: Weather Information Assistant

Many applications need to access external data sources, such as weather information for location-based services. This project demonstrates how to connect Claude Code to a weather API, allowing Claude to provide current weather information during development discussions.

## Learning Objectives

By completing this project, you will:
- Understand MCP configuration and setup
- Learn how to connect Claude Code to external APIs
- Practice secure credential management with environment variables
- Explore how external data can enhance Claude's capabilities

## Project Steps

### Step 1: Choose a Weather API

For this project, we'll use the OpenWeatherMap API, which provides current weather data. Sign up for a free API key at [openweathermap.org](https://openweathermap.org/api).

### Step 2: Create MCP Configuration

Create a `.mcp.json` file in your project directory:

```json
{
  "weather-api": {
    "type": "http",
    "url": "https://api.openweathermap.org/data/2.5",
    "headers": {
      "Content-Type": "application/json"
    }
  }
}
```

### Step 3: Set Up Environment Variables

Before using the MCP connector, you need to set up your API key as an environment variable:

```bash
export OPENWEATHER_API_KEY="your-api-key-here"
```

### Step 4: Create a Skill to Use the Weather API

Create a skill that guides Claude on how to use the weather API effectively:

```bash
mkdir -p skills/weather-assistant/{references,examples}
```

Create `skills/weather-assistant/SKILL.md`:

```markdown
---
name: Weather Information Assistant
description: Get current weather information for locations
version: 1.0.0
---

# Weather Information Assistant

## Purpose
This skill guides the use of the weather API to provide current weather information during development discussions.

## Usage Guidelines
When asked about weather information:
1. Use the weather API to get current conditions
2. Provide temperature in both Celsius and Fahrenheit
3. Include humidity, wind speed, and conditions
4. Format the response in a clear, readable way

## API Endpoints
- Current weather: `/weather?q={city}&appid={key}&units=metric`
- Forecast: `/forecast?q={city}&appid={key}&units=metric`

## Response Format
Present weather information as:
- Current temperature
- Feels like temperature
- Weather conditions (sunny, rainy, etc.)
- Humidity percentage
- Wind speed
- Additional relevant information
```

### Step 5: Create an Example Script

Create `skills/weather-assistant/scripts/weather-request.js`:

```javascript
// Example script to demonstrate weather API usage
// This is a conceptual example - actual implementation would depend on your MCP setup

const getWeather = async (city) => {
  // This would use the MCP connector to call the weather API
  // The actual implementation would use Claude Code's MCP tools
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`
  );
  return response.json();
};

module.exports = { getWeather };
```

### Step 6: Test Your MCP Connector

1. Set your API key as an environment variable:
   ```bash
   export OPENWEATHER_API_KEY="your-api-key-here"
   ```

2. Start Claude Code in your project directory where the `.mcp.json` file is located.

3. Try asking Claude for weather information:
   ```
   What's the current weather in London?
   ```

4. Claude should use the MCP connector to fetch real weather data.

## Understanding MCP Components

### Configuration File
The `.mcp.json` file defines how Claude Code connects to external services:
- `type`: The connection type (http, stdio, ws, sse)
- `url`: The base URL for API endpoints
- `headers`: Default headers to include with requests

### Environment Variables
MCP uses environment variables for secure credential management:
- Never hardcode API keys in configuration files
- Use `${VARIABLE_NAME}` syntax to reference environment variables
- Document required environment variables clearly

### Security Best Practices
- Use environment variables for all sensitive information
- Follow the principle of least privilege for API keys
- Regularly rotate API keys
- Monitor API usage and set appropriate rate limits

## Real-World Applications

### Development Environment Integration
- Get real-time data for testing and development
- Access production metrics during debugging
- Connect to issue trackers for status updates

### Automated Workflows
- Check weather conditions before scheduling outdoor deployments
- Access external documentation and resources
- Integrate with monitoring and alerting systems

## Troubleshooting Common Issues

### Connection Problems
- Verify your API key is correct and has proper permissions
- Check that your environment variable is set correctly
- Ensure the API endpoint is accessible from your network

### Authentication Issues
- Confirm the API key is passed correctly in headers
- Check that the API service is properly configured
- Verify the API key hasn't expired or been revoked

### Rate Limiting
- Implement appropriate delays between requests
- Check the API's rate limit documentation
- Consider caching responses for frequently requested data

## Extending the Project

Consider enhancing your MCP connector with:

1. **Multiple Endpoints**: Add support for weather forecasts and historical data
2. **Error Handling**: Create a skill for handling API errors gracefully
3. **Caching**: Implement response caching to reduce API calls
4. **Alternative APIs**: Add fallback weather services for redundancy

## Next Steps

After completing this project, you'll have a solid understanding of MCP configuration and external API integration. You can:
- Connect Claude Code to other APIs relevant to your work
- Create more complex MCP configurations with multiple services
- Combine MCP with skills and subagents for more sophisticated workflows

In the next project, you'll explore subagents by creating a specialized agent for code exploration.