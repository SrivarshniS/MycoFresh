import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AIAssistantModal from './AIAssistantModal';

export default function Header({ showAI = false }) {
  const [aiModalVisible, setAiModalVisible] = useState(false);

  const handleAIClick = () => {
    setAiModalVisible(true);
  };

  return (
    <>
      <View style={styles.header}>
        <Text style={styles.logo}>
          Myco<Text style={{ color: '#3BA55D' }}>Fresh</Text>
        </Text>

        {showAI && (
          <TouchableOpacity style={styles.iconBtn} onPress={handleAIClick}>
            <Ionicons name="chatbubbles" size={28} color="#000000ff" />
          </TouchableOpacity>
        )}
      </View>

      <AIAssistantModal
        visible={aiModalVisible}
        onClose={() => setAiModalVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    paddingTop: 60,
    paddingVertical: 15,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  iconBtn: {
    padding: 5,
    paddingRight: 20,
  },
});
