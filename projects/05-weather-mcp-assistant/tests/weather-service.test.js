// Tests for Weather Service

const { WeatherService } = require('../src/weather-service');

// Mock fetch responses
global.fetch = jest.fn();

describe('WeatherService', () => {
    let service;

    beforeEach(() => {
        service = new WeatherService('test-api-key');
        fetch.mockClear();
    });

    test('should format current weather data correctly', () => {
        const mockWeatherData = {
            name: 'London',
            sys: { country: 'GB' },
            main: {
                temp: 15.5,
                feels_like: 14.2,
                humidity: 75
            },
            weather: [{ description: 'scattered clouds' }],
            wind: { speed: 3.5, deg: 180 },
            visibility: 10000,
            dt: 1640995200
        };

        const formatted = service.formatCurrentWeather(mockWeatherData);

        expect(formatted.location.city).toBe('London');
        expect(formatted.current.temperature).toBe(16); // Rounded
        expect(formatted.current.humidity).toBe(75);
        expect(formatted.current.description).toBe('scattered clouds');
    });

    test('should group forecast by day', () => {
        const mockForecastList = [
            {
                dt: 1640995200, // 2022-01-01
                main: { temp: 15 },
                weather: [{ description: 'sunny' }],
                rain: { '3h': 0.5 }
            },
            {
                dt: 1641081600, // 2022-01-02
                main: { temp: 18 },
                weather: [{ description: 'rainy' }],
                rain: { '3h': 2.0 }
            }
        ];

        const grouped = service.groupForecastByDay(mockForecastList);

        expect(grouped.length).toBe(2);
        expect(grouped[0].date).toBe('2022-01-01');
        expect(grouped[0].temps).toContain(15);
    });

    test('should generate recommendations based on weather', () => {
        const current = {
            temperature: 32,
            humidity: 85,
            windSpeed: 12
        };
        const forecast = { precipitationChance: 70 };

        const recommendations = service.generateRecommendations(current, forecast);

        expect(recommendations).toContain("Hot weather - stay hydrated and limit outdoor activities during peak heat");
        expect(recommendations).toContain("High humidity today - stay hydrated and take breaks in air conditioning if possible");
        expect(recommendations).toContain("Windy conditions expected - secure loose outdoor items");
        expect(recommendations).toContain("Significant chance of rain - consider carrying an umbrella");
    });
});