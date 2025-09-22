import React from 'react';
import {
    MapPin,
    Thermometer,
    Droplets,
    Wind,
    Eye,
    Sunrise,
    Sunset,
    Cloud,
    Sun,
    CloudRain,
    Snowflake,
    Zap
} from 'lucide-react';
import './WeatherCard.css';

const WeatherCard = ({ weather }) => {
    const getWeatherIcon = (condition, size = 80) => {
        const iconMap = {
            'clear': <Sun size={size} />,
            'clouds': <Cloud size={size} />,
            'rain': <CloudRain size={size} />,
            'snow': <Snowflake size={size} />,
            'thunderstorm': <Zap size={size} />,
            'drizzle': <Droplets size={size} />,
            'mist': <Cloud size={size} />,
            'fog': <Cloud size={size} />,
            'haze': <Cloud size={size} />,
        };

        return iconMap[condition.toLowerCase()] || <Cloud size={size} />;
    };

    const formatTime = (timestamp) => {
        return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatDate = (timestamp) => {
        return new Date(timestamp * 1000).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="weather-card">
            <div className="weather-header">
                <div className="location">
                    <MapPin size={20} />
                    <span>{weather.name}, {weather.sys.country}</span>
                </div>
                <div className="date">
                    {formatDate(weather.dt)}
                </div>
            </div>

            <div className="weather-main">
                <div className="weather-icon">
                    {getWeatherIcon(weather.weather[0].main)}
                </div>
                <div className="weather-info">
                    <div className="temperature">
                        {Math.round(weather.main.temp)}°C
                    </div>
                    <div className="description">
                        {weather.weather[0].description.charAt(0).toUpperCase() +
                            weather.weather[0].description.slice(1)}
                    </div>
                    <div className="feels-like">
                        Feels like {Math.round(weather.main.feels_like)}°C
                    </div>
                </div>
            </div>

            <div className="weather-details">
                <div className="detail-item">
                    <Thermometer size={20} />
                    <div className="detail-content">
                        <span className="detail-label">Temperature</span>
                        <span className="detail-value">
                            {Math.round(weather.main.temp_min)}° - {Math.round(weather.main.temp_max)}°
                        </span>
                    </div>
                </div>

                <div className="detail-item">
                    <Droplets size={20} />
                    <div className="detail-content">
                        <span className="detail-label">Humidity</span>
                        <span className="detail-value">{weather.main.humidity}%</span>
                    </div>
                </div>

                <div className="detail-item">
                    <Wind size={20} />
                    <div className="detail-content">
                        <span className="detail-label">Wind Speed</span>
                        <span className="detail-value">{weather.wind.speed} m/s</span>
                    </div>
                </div>

                <div className="detail-item">
                    <Eye size={20} />
                    <div className="detail-content">
                        <span className="detail-label">Visibility</span>
                        <span className="detail-value">
                            {weather.visibility ? (weather.visibility / 1000).toFixed(1) : 'N/A'} km
                        </span>
                    </div>
                </div>

                <div className="detail-item">
                    <Sunrise size={20} />
                    <div className="detail-content">
                        <span className="detail-label">Sunrise</span>
                        <span className="detail-value">{formatTime(weather.sys.sunrise)}</span>
                    </div>
                </div>

                <div className="detail-item">
                    <Sunset size={20} />
                    <div className="detail-content">
                        <span className="detail-label">Sunset</span>
                        <span className="detail-value">{formatTime(weather.sys.sunset)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WeatherCard;


