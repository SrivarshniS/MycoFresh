import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import Header from "../components/Header";

export default function BuySeedsScreen() {
  const [search, setSearch] = useState("");
  const [seeds, setSeeds] = useState([
    { id: 1, name: "Button Mushroom", type: "Organic", price: 50, quantity: 10 },
    { id: 2, name: "Oyster Mushroom", type: "Hybrid", price: 70, quantity: 5 },
    { id: 3, name: "Shiitake Mushroom", type: "Organic", price: 100, quantity: 8 },
  ]);

  const buySeed = (seedName) => {
    Alert.alert("Purchase Successful", `You have purchased ${seedName} seeds!`);
  };

  const filteredSeeds = seeds.filter((seed) =>
    seed.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Header />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Feather name="search" size={20} color="#777" />
        <TextInput
          placeholder="Search seeds..."
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Seed List */}
      <ScrollView
        contentContainerStyle={{ paddingBottom: 30, paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {filteredSeeds.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Feather name="package" size={60} color="#ccc" />
            <Text style={styles.emptyText}>No seeds found</Text>
          </View>
        ) : (
          filteredSeeds.map((seed) => (
            <View key={seed.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.seedName}>{seed.name}</Text>
                <View
                  style={[
                    styles.badge,
                    {
                      backgroundColor:
                        seed.type === "Organic" ? "#D4EFDF" : "#FADBD8",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.badgeText,
                      {
                        color:
                          seed.type === "Organic" ? "#2E8B57" : "#C0392B",
                      },
                    ]}
                  >
                    {seed.type}
                  </Text>
                </View>
              </View>

              <Text style={styles.detail}>💰 Price: ₹{seed.price} / pack</Text>
              <Text style={styles.detail}>📦 Available: {seed.quantity}</Text>

              <TouchableOpacity
                style={styles.buyButton}
                onPress={() => buySeed(seed.name)}
              >
                <Feather name="shopping-cart" size={18} color="#fff" />
                <Text style={styles.buyText}>Buy Now</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },

  searchContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 15,
    borderRadius: 12,
    paddingHorizontal: 15,
    alignItems: "center",
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    paddingLeft: 10,
    fontSize: 16,
    color: "#333",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 15,
    marginVertical: 8,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  seedName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2d3436",
  },
  detail: {
    color: "#555",
    marginBottom: 4,
    fontSize: 15,
  },

  badge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  badgeText: {
    fontWeight: "600",
    fontSize: 13,
  },

  buyButton: {
    flexDirection: "row",
    backgroundColor: "#3BA55D",
    paddingVertical: 10,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    gap: 6,
  },
  buyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  emptyContainer: {
    alignItems: "center",
    marginTop: 100,
  },
  emptyText: {
    marginTop: 10,
    color: "#777",
    fontSize: 16,
  },
});
