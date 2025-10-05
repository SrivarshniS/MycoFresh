import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, TextInput, Modal 
} from 'react-native';
import Header from '../components/Header';

export default function HomeScreen() {
  const [cards, setCards] = useState([
    { id: 1, day: 5, totalDays: 32, name: 'Amanita muscaria' },
    { id: 2, day: 5, totalDays: 32, name: 'Amanita muscaria' },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [newCardName, setNewCardName] = useState('');
  const [newCardDay, setNewCardDay] = useState('');

  const addCard = () => {
    if (newCardName && newCardDay) {
      const newCard = {
        id: cards.length + 1,
        day: parseInt(newCardDay),
        totalDays: 32,
        name: newCardName,
      };
      setCards([...cards, newCard]);
      setModalVisible(false);
      setNewCardName('');
      setNewCardDay('');
    }
  };

  return (
    <View style={{ flex: 1 , backgroundColor: '#fff'}}>
      <Header />
      <ScrollView style={styles.container}>
        <View style={styles.infoCard}>
          <Text>Location: Salem</Text>
          <Text>Temperature: 37°C</Text>
          <Text>Weather: 40°C</Text>
          <Text>Climate: Sunny</Text>
        </View>

        <TouchableOpacity style={styles.newButton} onPress={() => setModalVisible(true)}>
          <Text style={styles.newText}>+ New</Text>
        </TouchableOpacity>

        {cards.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.dayBadge}>Day: {item.day} of {item.totalDays}</Text>
              <Text style={styles.mushName}>Name: {item.name}</Text>
            </View>
            <View style={styles.cardBody}>
              <View style={styles.infoBox}>
                <Text>Information of the day</Text>
              </View>
              <Image source={require('../../assets/mushroom.png')} style={styles.image} />
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Modal for adding new card */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 10 }}>Add New Mushroom</Text>
            <TextInput
              placeholder="Name"
              style={styles.input}
              value={newCardName}
              onChangeText={setNewCardName}
            />
            <TextInput
              placeholder="Day"
              style={styles.input}
              value={newCardDay}
              keyboardType="numeric"
              onChangeText={setNewCardDay}
            />
            <TouchableOpacity style={styles.addButton} onPress={addCard}>
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Add</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setModalVisible(false)} style={{ marginTop: 10 }}>
              <Text style={{ color: 'red', textAlign: 'center' }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, backgroundColor: '#fff' },
  logo: { fontSize: 28, fontWeight: 'bold', marginBottom: 15 },
  infoCard: {
    backgroundColor: '#dff6e0',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  newButton: {
    backgroundColor: '#111',
    padding: 10,
    alignSelf: 'flex-end',
    borderRadius: 8,
   // marginBottom: 10,
  },
  newText: { color: '#fff', fontWeight: 'bold' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginTop: 15,
    padding: 10,
    elevation: 3,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  dayBadge: { backgroundColor: '#3BA55D', color: '#fff', paddingHorizontal: 8, borderRadius: 5 },
  mushName: { fontWeight: 'bold' },
  cardBody: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoBox: {
    backgroundColor: '#eaeaea',
    padding: 20,
    borderRadius: 8,
    width: '65%',
  },
  image: { width: 70, height: 70, resizeMode: 'contain' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: '#3BA55D',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
});
