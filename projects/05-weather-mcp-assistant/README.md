# Project 5: Weather MCP Assistant

## Overview

This project builds on the MCP connector concept from Project 2, creating a more sophisticated weather assistant that combines MCP with practical application. You'll learn how to create a comprehensive system that connects to external weather services and provides intelligent responses based on the data.

## Real-World Example: Development Environment Weather Assistant

Developers often need to consider external factors when planning deployments or outdoor activities related to their work. This project demonstrates how to create an intelligent assistant that can provide weather information and make recommendations based on the data.

## Learning Objectives

By completing this project, you will:
- Create a comprehensive MCP configuration for weather services
- Develop skills that guide weather data interpretation
- Implement intelligent responses based on weather conditions
- Combine MCP with skills for enhanced functionality

## Project Steps

### Step 1: Create MCP Configuration

Create a comprehensive `.mcp.json` file for weather services:

```json
{
  "weather-services": {
    "current-weather": {
      "type": "http",
      "url": "https://api.openweathermap.org/data/2.5/weather",
      "headers": {
        "Content-Type": "application/json"
      }
    },
    "weather-forecast": {
      "type": "http",
      "url": "https://api.openweathermap.org/data/2.5/forecast",
      "headers": {
        "Content-Type": "application/json"
      }
    },
    "weather-geocoding": {
      "type": "http",
      "url": "https://api.openweathermap.org/geo/1.0/direct",
      "headers": {
        "Content-Type": "application/json"
      }
    }
  }
}
```

### Step 2: Create Weather Interpretation Skills

Create skills that guide the interpretation of weather data:

```bash
mkdir -p skills/weather-interpretation/{references,examples,scripts}
```

Create `skills/weather-interpretation/SKILL.md`:

```markdown
---
name: Weather Data Interpretation
description: Guidelines for interpreting and presenting weather data
version: 1.0.0
---

# Weather Data Interpretation

## Purpose
This skill guides the interpretation of weather data from external APIs and provides appropriate responses based on the information.

## Data Interpretation Guidelines

### Temperature Interpretation
- Convert temperatures to both Celsius and Fahrenheit
- Provide context for temperature readings
- Consider user location and preferences
- Highlight extreme temperatures

### Precipitation Assessment
- Interpret precipitation probability
- Assess precipitation intensity
- Consider timing of precipitation
- Evaluate impact on outdoor activities

### Wind Conditions
- Interpret wind speed and direction
- Assess impact on outdoor activities
- Consider wind chill factor
- Evaluate safety implications

### Weather Condition Classification
- Clear: Sky is clear, visibility good
- Clouds: Partly cloudy to overcast
- Rain: Light to heavy precipitation
- Snow: Various snow conditions
- Storm: Thunderstorms, severe weather
- Extreme: Dangerous conditions requiring caution

## Response Formatting

### Standard Weather Response
When providing weather information, include:
1. Current conditions
2. Temperature (both units)
3. Humidity and pressure
4. Wind information
5. Brief forecast summary
6. Relevant recommendations

### Special Condition Responses
For special conditions, provide:
- Safety recommendations
- Impact assessment
- Alternative suggestions
- Timing information

## Safety Considerations

### Extreme Weather
When encountering extreme weather conditions:
- Prioritize safety information
- Provide specific recommendations
- Suggest postponing outdoor activities
- Include emergency contact information when appropriate

### Moderate Conditions
For moderate conditions:
- Provide balanced assessment
- Offer preparation suggestions
- Include timing information
- Consider user preferences

## Contextual Responses

### Time-Based Context
- Morning: Focus on day ahead
- Afternoon: Include afternoon/evening forecast
- Evening: Focus on overnight and next day
- Night: Emphasize safety and preparation

### Activity-Based Context
- Outdoor work: Focus on safety and timing
- Travel: Include route conditions
- Events: Consider specific requirements
- Recreation: Tailor to activity type
```

### Step 3: Create Location-Based Skills

Create `skills/weather-location/SKILL.md`:

```markdown
---
name: Weather Location Services
description: Guidelines for handling location-based weather requests
version: 1.0.0
---

# Weather Location Services

## Purpose
This skill guides the handling of location-based weather requests and location resolution.

## Location Resolution Process

### 1. Explicit Location
When user provides specific location:
- Use exact location provided
- Verify location exists if possible
- Convert to appropriate format for API

### 2. Implicit Location
When location is implied:
- Use default location if set
- Ask for clarification if needed
- Use context to infer location

### 3. Multiple Location Formats
Support these location formats:
- City names: "London", "New York"
- Coordinates: "40.7128,-74.0060"
- Postal codes: "10001", "SW1A 1AA"
- Natural language: "downtown Seattle", "the beach"

## Location Accuracy

### Verification
- Validate location exists before requesting weather
- Use geocoding services when needed
- Provide alternatives if location is ambiguous
- Handle location not found errors gracefully

### Fallbacks
- Use default location when specific location fails
- Provide nearest major city if exact location unavailable
- Suggest alternative locations
- Allow user to specify different location

## Location Caching

### Performance Optimization
- Cache recent location lookups
- Store location coordinates for reuse
- Implement reasonable cache expiration
- Handle cache invalidation appropriately

## Privacy Considerations

### Location Privacy
- Don't store personal location data
- Allow users to specify locations explicitly
- Don't use device location without permission
- Provide clear location usage information
```

### Step 4: Create Decision-Making Skills

Create `skills/weather-decisions/SKILL.md`:

```markdown
---
name: Weather-Based Decision Making
description: Guidelines for making recommendations based on weather data
version: 1.0.0
---

# Weather-Based Decision Making

## Purpose
This skill guides the creation of recommendations and decisions based on weather conditions.

## Decision Framework

### 1. Activity Suitability Assessment
For each activity type, evaluate:
- Current conditions
- Forecast conditions
- Safety considerations
- Optimal timing

### 2. Risk Assessment
Evaluate risks based on:
- Weather severity
- Duration of exposure
- User preparedness
- Available alternatives

### 3. Recommendation Priority
Provide recommendations in this order:
1. Safety first (cancel if dangerous)
2. Optimal timing
3. Preparation suggestions
4. Alternative options

## Activity-Specific Guidelines

### Outdoor Work Activities
- Construction/delivery: Consider rain, wind, extreme temperatures
- Events: Focus on precipitation and temperature comfort
- Maintenance: Consider precipitation and temperature effects
- Installation: Evaluate wind and precipitation impact

### Travel Considerations
- Driving: Focus on precipitation, visibility, road conditions
- Flying: Consider wind, visibility, storms
- Walking/cycling: Evaluate temperature, precipitation, wind
- Public transport: Consider weather impact on routes

## Weather Thresholds

### Temperature Guidelines
- Below 0°C (32°F): Consider freezing conditions
- Above 30°C (86°F): Consider heat safety
- Large fluctuations: Consider preparation needs

### Precipitation Guidelines
- 0-30% chance: Generally safe for outdoor activities
- 30-60% chance: Consider backup plans
- 60%+ chance: Consider alternatives
- Heavy precipitation: Avoid outdoor activities

### Wind Guidelines
- Below 15 km/h: Minimal impact
- 15-30 km/h: Consider for sensitive activities
- 30+ km/h: Significant impact on outdoor activities
- 50+ km/h: Avoid outdoor activities if possible

## Communication Style

### Clarity
- Use clear, specific language
- Avoid meteorological jargon
- Provide actionable information
- Include timing when relevant

### Tone
- Professional but approachable
- Prioritize safety information
- Offer helpful alternatives
- Be empathetic to user needs

## Response Templates

### Recommendation Response
```
Based on current weather conditions in [location]:
- Current: [conditions]
- Recommendation: [specific recommendation]
- Reasoning: [brief explanation]
- Alternatives: [if applicable]
```

### Warning Response
```
Weather warning for [location]:
- Conditions: [specific dangerous conditions]
- Risk: [level and type of risk]
- Action: [immediate action needed]
- Timing: [when conditions will improve if applicable]
```
```

### Step 5: Create Example Scripts

Create `skills/weather-decisions/scripts/weather-advisor.js`:

```javascript
// Example script to demonstrate weather-based decision making
// This is a conceptual example showing how the skills would guide real implementation

class WeatherAdvisor {
  constructor(weatherData, activityType) {
    this.weather = weatherData;
    this.activity = activityType;
  }

  assessSuitability() {
    const { temp, humidity, wind, rain, condition } = this.weather;

    // Apply the decision-making guidelines from the skills
    const riskFactors = this.evaluateRiskFactors();
    const recommendation = this.generateRecommendation(riskFactors);

    return {
      suitable: riskFactors.length === 0,
      riskFactors,
      recommendation,
      confidence: this.calculateConfidence()
    };
  }

  evaluateRiskFactors() {
    const risks = [];

    // Apply temperature guidelines
    if (this.weather.temp < 0) risks.push('Freezing temperatures');
    if (this.weather.temp > 35) risks.push('Extreme heat');

    // Apply precipitation guidelines
    if (this.weather.rain > 60) risks.push('High precipitation chance');

    // Apply wind guidelines
    if (this.weather.wind > 50) risks.push('Dangerous wind conditions');

    return risks;
  }

  generateRecommendation(riskFactors) {
    if (riskFactors.length > 0) {
      return `Not recommended due to: ${riskFactors.join(', ')}. Consider postponing or moving indoors.`;
    }

    return 'Conditions are suitable for your planned activity.';
  }

  calculateConfidence() {
    // Confidence based on forecast certainty
    return this.weather.forecastCertainty || 'Medium';
  }
}

module.exports = WeatherAdvisor;
```

### Step 6: Create MCP Integration Examples

Create `mcp/weather-integration/README.md`:

```markdown
# Weather MCP Integration

## Available Tools

### Current Weather
- `mcp__weather_services__current_weather`
- Fetches current weather conditions for a location
- Parameters: city, coordinates, or other location identifier

### Weather Forecast
- `mcp__weather_services__forecast_weather`
- Provides forecast data for upcoming period
- Parameters: location, time range

### Location Geocoding
- `mcp__weather_services__geocoding_direct`
- Converts location names to coordinates
- Parameters: location name, country code

## Usage Examples

### Getting Current Weather
```
Get current weather for London, UK.
```

### Getting Weather Forecast
```
Get 5-day forecast for New York City.
```

### Location Resolution
```
What are the coordinates for downtown Seattle?
```

## Error Handling

### API Limitations
- Handle rate limiting gracefully
- Implement retry logic for failed requests
- Provide alternative information when API unavailable
- Cache responses to reduce API calls

### Data Quality
- Validate API response structure
- Handle missing or incomplete data
- Provide fallback information when possible
- Log API errors for troubleshooting
```

### Step 7: Test Your Weather Assistant

1. Set up your OpenWeatherMap API key as an environment variable:
   ```bash
   export OPENWEATHER_API_KEY="your-api-key-here"
   ```

2. Start Claude Code in the project directory where your `.mcp.json` file is located.

3. Try asking weather-related questions:
   ```
   What's the weather like in San Francisco today?
   ```

4. Claude should use your MCP configuration to fetch weather data and apply your skills to interpret and present the information appropriately.

## Understanding MCP-Skill Integration

### Data Flow
1. MCP fetches raw weather data from external API
2. Skills interpret the data according to defined guidelines
3. Claude generates appropriate responses based on interpretation
4. Additional skills guide decision-making and recommendations

### Error Handling
- MCP handles API connectivity and authentication
- Skills define how to handle missing or invalid data
- Claude applies fallback strategies when needed

### Performance Optimization
- Skills can guide caching strategies
- MCP configuration can optimize API usage
- Local processing reduces dependency on external services

## Real-World Applications

### Development Environment
- Plan deployment timing based on weather
- Schedule outdoor infrastructure work
- Adjust team activities based on conditions

### Product Features
- Weather-aware application features
- Location-based service recommendations
- Safety alerts and notifications

### Business Operations
- Logistics planning based on weather
- Event scheduling and management
- Resource allocation and preparation

## Extending the Project

Consider enhancing your weather assistant with:

1. **Multiple Weather Services**: Add backup weather providers
2. **Advanced Analytics**: Include trends and patterns
3. **Custom Notifications**: Alert users of specific conditions
4. **Historical Data**: Include past weather for context

## Next Steps

After completing this project, you'll understand how to create sophisticated MCP integrations guided by comprehensive skills. You can:
- Create similar assistants for other external services
- Combine MCP with subagents for more complex workflows
- Develop skills for interpreting other types of external data

In the next project, you'll combine skills and MCP to create a documentation helper system.