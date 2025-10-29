import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from "react-native";
import { AntDesign, Feather } from "@expo/vector-icons";
import Header from "../components/Header";

export default function SellMushroomsScreen() {
  const [mushrooms, setMushrooms] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const addMushroom = () => {
    if (name && quantity && price) {
      const newMushroom = {
        id: Date.now(),
        name,
        quantity: Number(quantity),
        price: Number(price),
      };
      setMushrooms([...mushrooms, newMushroom]);
      setName("");
      setQuantity("");
      setPrice("");
      setModalVisible(false);
    } else {
      Alert.alert("Missing Details", "Please fill all the fields.");
    }
  };

  const deleteMushroom = (id) => {
    setMushrooms(mushrooms.filter((m) => m.id !== id));
  };

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView
        contentContainerStyle={{
          paddingBottom: 40,
          paddingHorizontal: 20,
        }}
      >
        {mushrooms.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Feather name="package" size={60} color="#c2c1c1ff" />
            <Text style={styles.emptyText}>No mushrooms added yet</Text>
            <TouchableOpacity
              style={styles.newButton}
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.newText}>+ Add Mushroom</Text>
            </TouchableOpacity>
          </View>
        ) : (
          mushrooms.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.mushName}>{item.name}</Text>
                <Text style={styles.detail}>
                  Quantity: <Text style={styles.bold}>{item.quantity}</Text> kg
                </Text>
                <Text style={styles.detail}>
                  Price: <Text style={styles.bold}>₹{item.price}</Text>
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => deleteMushroom(item.id)}
                style={styles.deleteButton}
              >
                <Feather name="trash-2" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>

      {/* Floating Add Button */}
      {/* Floating Button (only visible when mushrooms exist) */}
      {mushrooms.length !== 0 && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => setModalVisible(true)}
        >
          <AntDesign name="plus" size={28} color="#fff" />
        </TouchableOpacity>
      )}

      {/* Modal for adding mushroom */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add New Mushroom</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <AntDesign name="closecircle" size={22} color="#444" />
              </TouchableOpacity>
            </View>

            <TextInput
              placeholder="Mushroom Name"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
            <TextInput
              placeholder="Quantity (kg)"
              style={styles.input}
              value={quantity}
              keyboardType="numeric"
              onChangeText={setQuantity}
            />
            <TextInput
              placeholder="Price (₹)"
              style={styles.input}
              value={price}
              keyboardType="numeric"
              onChangeText={setPrice}
            />

            <TouchableOpacity style={styles.addButton} onPress={addMushroom}>
              <Text style={styles.addButtonText}>Add Mushroom</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f8f8" },

  newButton: {
    backgroundColor: "#3BA55D",
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    gap: 8,
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginVertical: 12,
    elevation: 3,
  },
  newText: { color: "#fff", fontWeight: "bold", fontSize: 13 },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  mushName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
    marginBottom: 4,
  },
  detail: { color: "#555", marginBottom: 2 },
  bold: { fontWeight: "600", color: "#000" },
  deleteButton: {
    backgroundColor: "#e63946",
    padding: 8,
    borderRadius: 8,
    marginLeft: 10,
  },

  emptyContainer: {
    paddingTop: 150,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 60,
  },
  emptyText: {
    marginTop: 10,
    color: "#888",
    fontSize: 16,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: "#3BA55D",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 25,
    backgroundColor: "#3BA55D",
    width: 54,
    height: 54,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
  },
});
