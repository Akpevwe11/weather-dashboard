import React from 'react';
import {
    Sun,
    Cloud,
    CloudRain,
    Snowflake,
    Zap,
    Droplets,
    Wind,
    Thermometer
} from 'lucide-react';
import './Forecast.css';

const Forecast = ({ forecast }) => {
    const getWeatherIcon = (condition, size = 24) => {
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

    const formatDate = (timestamp) => {
        const date = new Date(timestamp * 1000);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === today.toDateString()) {
            return 'Today';
        } else if (date.toDateString() === tomorrow.toDateString()) {
            return 'Tomorrow';
        } else {
            return date.toLocaleDateString('en-US', { weekday: 'short' });
        }
    };

    const formatTime = (timestamp) => {
        return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Group forecast by day
    const groupedForecast = forecast.list.reduce((acc, item) => {
        const date = new Date(item.dt * 1000).toDateString();
        if (!acc[date]) {
            acc[date] = [];
        }
        acc[date].push(item);
        return acc;
    }, {});

    // Get the next 5 days
    const forecastDays = Object.entries(groupedForecast).slice(0, 5);

    return (
        <div className="forecast">
            <h2 className="forecast-title">5-Day Forecast</h2>
            <div className="forecast-container">
                {forecastDays.map(([date, dayForecast]) => {
                    const dayData = dayForecast[0]; // Use first item of the day
                    const maxTemp = Math.max(...dayForecast.map(item => item.main.temp_max));
                    const minTemp = Math.min(...dayForecast.map(item => item.main.temp_min));
                    const avgHumidity = Math.round(
                        dayForecast.reduce((sum, item) => sum + item.main.humidity, 0) / dayForecast.length
                    );
                    const avgWindSpeed = (
                        dayForecast.reduce((sum, item) => sum + item.wind.speed, 0) / dayForecast.length
                    ).toFixed(1);

                    return (
                        <div key={date} className="forecast-day">
                            <div className="forecast-date">
                                {formatDate(dayData.dt)}
                            </div>

                            <div className="forecast-icon">
                                {getWeatherIcon(dayData.weather[0].main)}
                            </div>

                            <div className="forecast-description">
                                {dayData.weather[0].description.charAt(0).toUpperCase() +
                                    dayData.weather[0].description.slice(1)}
                            </div>

                            <div className="forecast-temps">
                                <span className="temp-max">{Math.round(maxTemp)}°</span>
                                <span className="temp-min">{Math.round(minTemp)}°</span>
                            </div>

                            <div className="forecast-details">
                                <div className="forecast-detail">
                                    <Droplets size={14} />
                                    <span>{avgHumidity}%</span>
                                </div>
                                <div className="forecast-detail">
                                    <Wind size={14} />
                                    <span>{avgWindSpeed}m/s</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Forecast;
