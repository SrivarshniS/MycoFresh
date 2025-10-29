import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const AboutUs = () => {
  return (
    <View>
      <Text style={styles.title}>About Us</Text>
      <Text style={styles.description}>
        Welcome to MycoFresh, your trusted partner in the world of mushrooms. We are dedicated to providing high-quality mushroom seeds and a platform for mushroom enthusiasts to buy and sell their products. Our mission is to promote sustainable mushroom farming and support local growers by connecting them with a wider audience. Whether you're a seasoned farmer or just starting out, MycoFresh is here to help you grow and succeed in the mushroom industry.
      </Text>
    </View>
  )
}

export default AboutUs

const styles = StyleSheet.create({
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginVertical: 16,
        textAlign: 'center',
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        marginHorizontal: 16,
        textAlign: 'justify',
    },
})