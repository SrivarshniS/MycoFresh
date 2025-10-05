import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert 
} from 'react-native';
import Header from '../components/Header';

export default function BuySeedsScreen() {
  // Dummy data for seeds
  const [seeds, setSeeds] = useState([
    { id: 1, name: 'Button Mushroom', type: 'Organic', price: 50, quantity: 10 },
    { id: 2, name: 'Oyster Mushroom', type: 'Hybrid', price: 70, quantity: 5 },
    { id: 3, name: 'Shiitake Mushroom', type: 'Organic', price: 100, quantity: 8 },
  ]);

  const buySeed = (seedName) => {
    Alert.alert('Purchase', `You have purchased ${seedName}!`);
  };

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        {seeds.map((seed) => (
          <View key={seed.id} style={styles.card}>
            <Text style={styles.seedName}>{seed.name}</Text>
            <Text>Type: {seed.type}</Text>
            <Text>Price: ₹{seed.price}</Text>
            <Text>Available: {seed.quantity}</Text>
            <TouchableOpacity 
              style={styles.buyButton} 
              onPress={() => buySeed(seed.name)}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Buy</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  card: {
    backgroundColor: '#eaeaea',
    borderRadius: 10,
    padding: 15,
    marginHorizontal: 20,
    marginVertical: 10,
  },
  seedName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  buyButton: {
    backgroundColor: '#3BA55D',
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
});
