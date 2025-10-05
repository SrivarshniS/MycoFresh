import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>
        Myco<Text style={{ color: '#3BA55D' }}>Fresh</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    paddingTop: 60,
    paddingVertical: 15,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#fff', // or any color
    //elevation: 3, // shadow for Android
    //shadowColor: '#000', // shadow for iOS
    //shadowOffset: { width: 0, height: 2 },
    //shadowOpacity: 0.2,
    //shadowRadius: 2,
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
});
