import axios from 'axios';

// You'll need to get your own API key from https://openweathermap.org/api
// For demo purposes, I'm using a placeholder. Replace with your actual API key.
const API_KEY = 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const weatherAPI = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
});

// Helper function to handle API errors
const handleAPIError = (error) => {
    if (error.response) {
        // Server responded with error status
        const { status, data } = error.response;
        switch (status) {
            case 401:
                throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
            case 404:
                throw new Error('City not found. Please check the city name and try again.');
            case 429:
                throw new Error('API rate limit exceeded. Please try again later.');
            default:
                throw new Error(data.message || 'Failed to fetch weather data.');
        }
    } else if (error.request) {
        // Network error
        throw new Error('Network error. Please check your internet connection.');
    } else {
        // Other error
        throw new Error('An unexpected error occurred.');
    }
};

// Get current weather for a city
export const getCurrentWeather = async (city) => {
    try {
        if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
            // Return mock data for demo purposes
            return getMockWeatherData(city);
        }

        const response = await weatherAPI.get('/weather', {
            params: {
                q: city,
                appid: API_KEY,
                units: 'metric',
            },
        });

        return response.data;
    } catch (error) {
        handleAPIError(error);
    }
};

// Get 5-day forecast for a city
export const getForecast = async (city) => {
    try {
        if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
            // Return mock data for demo purposes
            return getMockForecastData(city);
        }

        const response = await weatherAPI.get('/forecast', {
            params: {
                q: city,
                appid: API_KEY,
                units: 'metric',
            },
        });

        return response.data;
    } catch (error) {
        handleAPIError(error);
    }
};

// Mock data for demo purposes when no API key is provided
const getMockWeatherData = (city) => {
    const mockData = {
        coord: { lon: -0.1257, lat: 51.5085 },
        weather: [
            {
                id: 800,
                main: 'Clear',
                description: 'clear sky',
                icon: '01d'
            }
        ],
        base: 'stations',
        main: {
            temp: 22,
            feels_like: 24,
            temp_min: 18,
            temp_max: 26,
            pressure: 1013,
            humidity: 65
        },
        visibility: 10000,
        wind: {
            speed: 3.6,
            deg: 230
        },
        clouds: {
            all: 0
        },
        dt: Math.floor(Date.now() / 1000),
        sys: {
            type: 2,
            id: 2019646,
            country: 'GB',
            sunrise: Math.floor(Date.now() / 1000) - 36000,
            sunset: Math.floor(Date.now() / 1000) + 36000
        },
        timezone: 0,
        id: 2643743,
        name: city,
        cod: 200
    };

    return mockData;
};

const getMockForecastData = (city) => {
    const baseTime = Math.floor(Date.now() / 1000);
    const mockForecast = {
        cod: '200',
        message: 0,
        cnt: 40,
        list: [],
        city: {
            id: 2643743,
            name: city,
            coord: { lat: 51.5085, lon: -0.1257 },
            country: 'GB',
            population: 8980000,
            timezone: 0,
            sunrise: baseTime - 36000,
            sunset: baseTime + 36000
        }
    };

    // Generate 5 days of mock forecast data
    for (let i = 0; i < 5; i++) {
        const dayTime = baseTime + (i * 24 * 3600);
        const conditions = ['Clear', 'Clouds', 'Rain', 'Clear', 'Clouds'];
        const temps = [22, 20, 18, 25, 23];

        mockForecast.list.push({
            dt: dayTime,
            main: {
                temp: temps[i],
                feels_like: temps[i] + 2,
                temp_min: temps[i] - 3,
                temp_max: temps[i] + 3,
                pressure: 1013,
                humidity: 60 + (i * 5)
            },
            weather: [
                {
                    id: 800 + i,
                    main: conditions[i],
                    description: conditions[i].toLowerCase() + ' sky',
                    icon: '01d'
                }
            ],
            clouds: { all: i * 20 },
            wind: { speed: 2 + i, deg: 180 + (i * 30) },
            visibility: 10000,
            pop: i * 0.1,
            sys: { pod: 'd' },
            dt_txt: new Date(dayTime * 1000).toISOString().split('T')[0] + ' 12:00:00'
        });
    }

    return mockForecast;
};


