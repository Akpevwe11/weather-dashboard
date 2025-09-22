# Weather Dashboard

A modern, responsive weather dashboard built with React that provides real-time weather information and 5-day forecasts for any city worldwide.

## Features

- 🌤️ **Current Weather**: Real-time weather data with temperature, humidity, wind speed, and more
- 📅 **5-Day Forecast**: Extended weather predictions with daily highs and lows
- 🔍 **City Search**: Search for weather in any city worldwide
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Beautiful gradient backgrounds and smooth animations
- ⚡ **Fast Loading**: Optimized performance with React best practices

## Screenshots

The dashboard features:
- Clean, modern interface with gradient backgrounds
- Weather cards with detailed information
- Interactive search functionality
- Responsive grid layout for forecasts
- Weather icons and visual indicators

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd weather-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Get your OpenWeatherMap API key:
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Get your API key from the dashboard

4. Configure the API key:
   - Open `src/services/weatherService.js`
   - Replace `YOUR_API_KEY_HERE` with your actual API key

5. Start the development server:
```bash
npm start
```

6. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## API Configuration

The app uses the OpenWeatherMap API for weather data. You'll need to:

1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your free API key
3. Update the `API_KEY` constant in `src/services/weatherService.js`

**Note**: The app includes mock data for demonstration purposes when no API key is configured.

## Project Structure

```
src/
├── components/
│   ├── SearchBar.js          # City search functionality
│   ├── SearchBar.css
│   ├── WeatherCard.js        # Current weather display
│   ├── WeatherCard.css
│   ├── Forecast.js           # 5-day forecast
│   └── Forecast.css
├── services/
│   └── weatherService.js     # API integration
├── App.js                    # Main application component
├── App.css                   # Main application styles
├── index.js                  # Application entry point
└── index.css                 # Global styles
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Technologies Used

- **React 18** - Frontend framework
- **CSS3** - Styling with modern features like flexbox and grid
- **Axios** - HTTP client for API requests
- **Lucide React** - Beautiful icon library
- **OpenWeatherMap API** - Weather data source

## Features in Detail

### Current Weather
- Temperature (current, feels like, min/max)
- Weather conditions and description
- Humidity percentage
- Wind speed and direction
- Visibility distance
- Sunrise and sunset times
- Location information

### 5-Day Forecast
- Daily weather predictions
- High and low temperatures
- Weather conditions
- Average humidity and wind speed
- Responsive grid layout

### Search Functionality
- Real-time city search
- Error handling for invalid cities
- Loading states and user feedback
- Responsive search bar

## Customization

### Styling
The app uses CSS custom properties for easy theming. You can modify colors in the CSS files:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --text-color: #333;
  --background-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Adding New Features
- Add new weather metrics in `WeatherCard.js`
- Extend forecast period in `Forecast.js`
- Add new API endpoints in `weatherService.js`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for providing the weather API
- [Lucide](https://lucide.dev/) for the beautiful icons
- [React](https://reactjs.org/) for the amazing framework


