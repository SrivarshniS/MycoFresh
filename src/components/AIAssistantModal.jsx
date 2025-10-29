import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Alert,
} from 'react-native';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { fetchWeatherData, getMushroomSuggestions } from '../services/weatherService';

export default function AIAssistantModal({ visible, onClose }) {
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
  const [mushroomSuggestions, setMushroomSuggestions] = useState([]);
  const [location, setLocation] = useState(null);

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Denied',
          'Location permission is required to provide weather-based mushroom suggestions.'
        );
        return false;
      }
      return true;
    } catch (error) {
      console.error('Error requesting location permission:', error);
      Alert.alert('Error', 'Failed to request location permission.');
      return false;
    }
  };

  const getCurrentLocation = async () => {
    try {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      return {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };
    } catch (error) {
      console.error('Error getting location:', error);
      throw error;
    }
  };

  const handleGetSuggestions = async () => {
    setLoading(true);
    try {
      // Request location permission
      const hasPermission = await requestLocationPermission();
      if (!hasPermission) {
        setLoading(false);
        return;
      }

      // Get current location
      const currentLocation = await getCurrentLocation();
      setLocation(currentLocation);

      // Fetch weather data
      const weather = await fetchWeatherData(
        currentLocation.latitude,
        currentLocation.longitude
      );
      setWeatherData(weather);

      // Get mushroom suggestions based on weather
      const suggestions = getMushroomSuggestions(weather.temperature, weather.climate);
      setMushroomSuggestions(suggestions);
    } catch (error) {
      console.error('Error getting suggestions:', error);
      Alert.alert(
        'Error',
        'Failed to get location or weather data. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const resetModal = () => {
    setWeatherData(null);
    setMushroomSuggestions([]);
    setLocation(null);
    setLoading(false);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Ionicons name="chatbubbles" size={24} color="#3BA55D" />
              <Text style={styles.headerTitle}>AI Assistant</Text>
            </View>
            <TouchableOpacity onPress={handleClose}>
              <AntDesign name="closecircle" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          {/* Content */}
          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {!weatherData ? (
              <View style={styles.welcomeSection}>
                <Text style={styles.welcomeTitle}>🍄 Mushroom Growing Assistant</Text>
                <Text style={styles.welcomeText}>
                  Get personalized mushroom growing suggestions based on your current weather conditions!
                </Text>
                <TouchableOpacity
                  style={styles.getStartedButton}
                  onPress={handleGetSuggestions}
                  disabled={loading}
                >
                  {loading ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <>
                      <Ionicons name="location" size={20} color="#fff" />
                      <Text style={styles.getStartedText}>Get Suggestions</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.resultsSection}>
                {/* Weather Info */}
                <View style={styles.weatherCard}>
                  <Text style={styles.weatherTitle}>Current Weather</Text>
                  <View style={styles.weatherInfo}>
                    <View style={styles.weatherLeft}>
                      <Text style={styles.temperature}>{weatherData.temperature}°C</Text>
                      <Text style={styles.climate}>{weatherData.climate}</Text>
                      <Text style={styles.location}>
                        📍 {weatherData.city}, {weatherData.country}
                      </Text>
                    </View>
                    <View style={styles.weatherRight}>
                      <Text style={styles.description}>{weatherData.description}</Text>
                      <Text style={styles.humidity}>Humidity: {weatherData.humidity}%</Text>
                    </View>
                  </View>
                </View>

                {/* Mushroom Suggestions */}
                <View style={styles.suggestionsSection}>
                  <Text style={styles.suggestionsTitle}>🍄 Recommended Mushrooms</Text>
                  {mushroomSuggestions.map((mushroom, index) => (
                    <View key={index} style={styles.mushroomCard}>
                      <View style={styles.mushroomHeader}>
                        <Text style={styles.mushroomName}>{mushroom.name}</Text>
                        <View style={styles.difficultyBadge}>
                          <Text style={styles.difficultyText}>{mushroom.difficulty}</Text>
                        </View>
                      </View>
                      <Text style={styles.mushroomReason}>{mushroom.reason}</Text>
                      <Text style={styles.mushroomTime}>Growing time: {mushroom.growingTime}</Text>
                    </View>
                  ))}
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.refreshButton}
                    onPress={handleGetSuggestions}
                    disabled={loading}
                  >
                    <Ionicons name="refresh" size={20} color="#3BA55D" />
                    <Text style={styles.refreshText}>Refresh</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '80%',
    backgroundColor: '#fff',
    borderRadius: 20,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  content: {
    flex: 1,
  },
  welcomeSection: {
    padding: 20,
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  getStartedButton: {
    backgroundColor: '#3BA55D',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    elevation: 3,
  },
  getStartedText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  resultsSection: {
    padding: 20,
  },
  weatherCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  weatherTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  weatherInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  weatherLeft: {
    flex: 1,
  },
  temperature: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#3BA55D',
  },
  climate: {
    fontSize: 18,
    color: '#666',
    marginTop: 5,
  },
  location: {
    fontSize: 14,
    color: '#888',
    marginTop: 5,
  },
  weatherRight: {
    flex: 1,
    alignItems: 'flex-end',
  },
  description: {
    fontSize: 16,
    color: '#333',
    textTransform: 'capitalize',
  },
  humidity: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  suggestionsSection: {
    marginBottom: 20,
  },
  suggestionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  mushroomCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    elevation: 2,
  },
  mushroomHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  mushroomName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  difficultyBadge: {
    backgroundColor: '#3BA55D',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  mushroomReason: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  mushroomTime: {
    fontSize: 12,
    color: '#888',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#3BA55D',
  },
  refreshText: {
    color: '#3BA55D',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 5,
  },
});
