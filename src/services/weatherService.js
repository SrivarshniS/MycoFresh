// Weather service for fetching weather data from OpenWeatherMap API
const WEATHER_API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'; // Replace with your actual API key
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const fetchWeatherData = async (latitude, longitude) => {
  try {
    const response = await fetch(
      `${WEATHER_API_URL}?lat=${latitude}&lon=${longitude}&appid=${WEATHER_API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    return {
      temperature: Math.round(data.main.temp),
      climate: data.weather[0].main,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      city: data.name,
      country: data.sys.country
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};

// Mushroom suggestions based on weather conditions
export const getMushroomSuggestions = (temperature, climate) => {
  const suggestions = [];
  
  // Temperature-based suggestions
  if (temperature >= 20 && temperature <= 30) {
    suggestions.push({
      name: "Oyster Mushroom",
      reason: "Perfect temperature range (20-30°C) for oyster mushrooms",
      difficulty: "Easy",
      growingTime: "2-3 weeks"
    });
  }
  
  if (temperature >= 15 && temperature <= 25) {
    suggestions.push({
      name: "Button Mushroom",
      reason: "Ideal temperature (15-25°C) for button mushrooms",
      difficulty: "Medium",
      growingTime: "3-4 weeks"
    });
  }
  
  if (temperature >= 10 && temperature <= 20) {
    suggestions.push({
      name: "Shiitake Mushroom",
      reason: "Cool temperature (10-20°C) perfect for shiitake cultivation",
      difficulty: "Medium",
      growingTime: "4-6 weeks"
    });
  }
  
  // Climate-based suggestions
  if (climate === 'Rain' || climate === 'Drizzle') {
    suggestions.push({
      name: "Enoki Mushroom",
      reason: "High humidity from rain conditions is perfect for enoki mushrooms",
      difficulty: "Easy",
      growingTime: "2-3 weeks"
    });
  }
  
  if (climate === 'Clear' || climate === 'Sunny') {
    suggestions.push({
      name: "Portobello Mushroom",
      reason: "Clear weather provides good ventilation for portobello growth",
      difficulty: "Medium",
      growingTime: "3-4 weeks"
    });
  }
  
  if (climate === 'Clouds' || climate === 'Overcast') {
    suggestions.push({
      name: "Lion's Mane Mushroom",
      reason: "Cloudy conditions provide ideal indirect light for lion's mane",
      difficulty: "Hard",
      growingTime: "4-6 weeks"
    });
  }
  
  // Default suggestions if no specific conditions match
  if (suggestions.length === 0) {
    suggestions.push(
      {
        name: "Oyster Mushroom",
        reason: "Versatile mushroom that grows well in most conditions",
        difficulty: "Easy",
        growingTime: "2-3 weeks"
      },
      {
        name: "Button Mushroom",
        reason: "Reliable choice for beginners in various weather conditions",
        difficulty: "Medium",
        growingTime: "3-4 weeks"
      }
    );
  }
  
  return suggestions.slice(0, 3); // Return top 3 suggestions
};
