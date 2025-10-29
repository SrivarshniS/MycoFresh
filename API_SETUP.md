# MycoFresh - AI Assistant Setup

## OpenWeatherMap API Setup

To enable the AI Assistant feature that provides weather-based mushroom growing suggestions, you need to set up an OpenWeatherMap API key.

### Step 1: Get API Key
1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to the API keys section
4. Copy your API key

### Step 2: Configure API Key
1. Open `src/services/weatherService.js`
2. Replace `YOUR_OPENWEATHERMAP_API_KEY` with your actual API key:

```javascript
const WEATHER_API_KEY = 'your_actual_api_key_here';
```

### Step 3: Install Dependencies
Run the following command to install the required location package:

```bash
npm install expo-location
```

### Step 4: Test the Feature
1. Start the app: `npm start`
2. Navigate to the Home screen
3. Tap the chat bubble icon in the header
4. Grant location permission when prompted
5. The AI Assistant will fetch your location, get weather data, and suggest mushrooms!

## Features

- **Location-based Weather**: Fetches current weather conditions based on your location
- **Smart Mushroom Suggestions**: Recommends mushrooms based on temperature and climate
- **Real-time Data**: Uses OpenWeatherMap API for accurate weather information
- **User-friendly Interface**: Clean modal design with loading states and error handling

## API Limits

The free OpenWeatherMap plan includes:
- 1,000 API calls per day
- Current weather data
- 5-day weather forecast
- Historical weather data (limited)

This should be more than sufficient for testing and development purposes.
