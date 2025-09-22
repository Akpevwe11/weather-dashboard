import React, { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';
import { getCurrentWeather, getForecast } from './services/weatherService';

function App() {
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [location, setLocation] = useState('London');

    const fetchWeather = async (city) => {
        setLoading(true);
        setError(null);
        try {
            const [currentWeather, forecastData] = await Promise.all([
                getCurrentWeather(city),
                getForecast(city)
            ]);
            setWeather(currentWeather);
            setForecast(forecastData);
        } catch (err) {
            setError('Failed to fetch weather data. Please try again.');
            console.error('Weather fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWeather(location);
    }, []);

    const handleSearch = (city) => {
        setLocation(city);
        fetchWeather(city);
    };

    return (
        <div className="App">
            <header className="app-header">
                <h1>Weather Dashboard</h1>
                <SearchBar onSearch={handleSearch} loading={loading} />
            </header>

            <main className="app-main">
                {error && (
                    <div className="error-message">
                        <p>{error}</p>
                    </div>
                )}

                {loading && (
                    <div className="loading">
                        <div className="spinner"></div>
                        <p>Loading weather data...</p>
                    </div>
                )}

                {weather && !loading && (
                    <>
                        <WeatherCard weather={weather} />
                        {forecast && <Forecast forecast={forecast} />}
                    </>
                )}
            </main>
        </div>
    );
}

export default App;


