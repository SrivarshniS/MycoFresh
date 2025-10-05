import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, Image 
} from 'react-native';
import Header from '../components/Header';

export default function SellMushroomsScreen() {
  const [mushrooms, setMushrooms] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');

  const addMushroom = () => {
    if (name && quantity && price) {
      const newMushroom = {
        id: mushrooms.length + 1,
        name,
        quantity,
        price,
      };
      setMushrooms([...mushrooms, newMushroom]);
      setName('');
      setQuantity('');
      setPrice('');
      setModalVisible(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header />

      <TouchableOpacity style={styles.newButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.newText}>+ Add Mushroom</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        {mushrooms.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.mushName}>{item.name}</Text>
            <Text>Quantity: {item.quantity}</Text>
            <Text>Price: ₹{item.price}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Modal for adding mushroom */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Mushroom</Text>

            <TextInput
              placeholder="Mushroom Name"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
            <TextInput
              placeholder="Quantity"
              style={styles.input}
              value={quantity}
              keyboardType="numeric"
              onChangeText={setQuantity}
            />
            <TextInput
              placeholder="Price"
              style={styles.input}
              value={price}
              keyboardType="numeric"
              onChangeText={setPrice}
            />

            <TouchableOpacity style={styles.addButton} onPress={addMushroom}>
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
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  newButton: {
    backgroundColor: '#111',
    padding: 10,
    alignSelf: 'center',
    borderRadius: 8,
    marginVertical: 10,
  },
  newText: { color: '#fff', fontWeight: 'bold' },
  card: {
    backgroundColor: '#eaeaea',
    borderRadius: 10,
    padding: 15,
    marginHorizontal: 20,
    marginVertical: 10,
  },
  mushName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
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
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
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
