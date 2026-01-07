// Weather Service for MCP Integration

class WeatherService {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://api.openweathermap.org/data/2.5';
    }

    async getCurrentWeather(city) {
        try {
            const response = await fetch(
                `${this.baseUrl}/weather?q=${city}&appid=${this.apiKey}&units=metric`
            );

            if (!response.ok) {
                throw new Error(`Weather API request failed: ${response.status}`);
            }

            const data = await response.json();
            return this.formatCurrentWeather(data);
        } catch (error) {
            console.error('Error fetching current weather:', error);
            throw error;
        }
    }

    async getForecast(city, days = 5) {
        try {
            const response = await fetch(
                `${this.baseUrl}/forecast?q=${city}&appid=${this.apiKey}&units=metric&cnt=${days * 8}`
            );

            if (!response.ok) {
                throw new Error(`Weather forecast API request failed: ${response.status}`);
            }

            const data = await response.json();
            return this.formatForecast(data);
        } catch (error) {
            console.error('Error fetching forecast:', error);
            throw error;
        }
    }

    formatCurrentWeather(data) {
        return {
            location: {
                city: data.name,
                country: data.sys.country
            },
            current: {
                temperature: Math.round(data.main.temp),
                feelsLike: Math.round(data.main.feels_like),
                description: data.weather[0].description,
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                windDirection: data.wind.deg,
                visibility: data.visibility ? data.visibility / 1000 : null, // Convert to km
                timestamp: new Date(data.dt * 1000).toISOString()
            }
        };
    }

    formatForecast(data) {
        const dailyData = this.groupForecastByDay(data.list);

        return {
            location: {
                city: data.city.name,
                country: data.city.country
            },
            forecast: dailyData.map(day => ({
                date: day.date,
                high: Math.round(Math.max(...day.temps)),
                low: Math.round(Math.min(...day.temps)),
                description: day.description,
                precipitationChance: day.rain ? Math.round(day.rain * 100) : 0
            }))
        };
    }

    groupForecastByDay(forecastList) {
        const days = {};

        forecastList.forEach(item => {
            const date = new Date(item.dt * 1000).toISOString().split('T')[0];

            if (!days[date]) {
                days[date] = {
                    date: date,
                    temps: [],
                    descriptions: [],
                    rain: 0
                };
            }

            days[date].temps.push(item.main.temp);
            days[date].descriptions.push(item.weather[0].description);

            if (item.rain && item.rain['3h']) {
                days[date].rain += item.rain['3h'];
            }
        });

        return Object.values(days);
    }

    async generateWeatherReport(city) {
        try {
            const [current, forecast] = await Promise.all([
                this.getCurrentWeather(city),
                this.getForecast(city, 3)
            ]);

            return {
                currentConditions: current,
                forecast: forecast,
                recommendations: this.generateRecommendations(current.current, forecast.forecast[0])
            };
        } catch (error) {
            console.error('Error generating weather report:', error);
            throw error;
        }
    }

    generateRecommendations(current, forecast) {
        const recommendations = [];

        if (current.humidity > 80) {
            recommendations.push("High humidity today - stay hydrated and take breaks in air conditioning if possible");
        }

        if (current.windSpeed > 10) {
            recommendations.push("Windy conditions expected - secure loose outdoor items");
        }

        if (forecast.precipitationChance > 50) {
            recommendations.push("Significant chance of rain - consider carrying an umbrella");
        }

        if (current.temperature > 30) {
            recommendations.push("Hot weather - stay hydrated and limit outdoor activities during peak heat");
        } else if (current.temperature < 5) {
            recommendations.push("Cold weather - dress warmly and be cautious of icy conditions");
        }

        return recommendations;
    }
}

// Example usage
async function example() {
    const service = new WeatherService(process.env.WEATHER_API_KEY);

    try {
        const report = await service.generateWeatherReport('London');
        console.log('Weather Report:', JSON.stringify(report, null, 2));
    } catch (error) {
        console.error('Failed to generate weather report:', error.message);
    }
}

module.exports = { WeatherService };