import React from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';

export default function WelcomeScreen({ navigation }) {
  return (
    <ImageBackground
      source={require('../../assets/welcome.png')}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.logo}>Myco<Text style={{ color: '#118f39ff' }}>Fresh</Text></Text>
        <Text style={styles.title}>Welcome to our store</Text>
        <Text style={styles.subtitle}>
          From seeding to selling, we've got your mushrooms covered
        </Text>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.btnText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, justifyContent: 'flex-end' },
  overlay: { padding: 25 },
  logo: { fontSize: 36, fontWeight: 'bold', color: '#fff' },
  title: { fontSize: 22, color: '#fff', marginTop: 5 },
  subtitle: { fontSize: 10, color: '#fff', marginVertical: 10 },
  button: { backgroundColor: '#3BA55D', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold' },
});
