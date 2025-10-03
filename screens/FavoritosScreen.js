import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function FavoritosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Suas Guardians Favoritas</Text>
      <Text style={styles.subtexto}>
        Selecione suas personagens favoritas para vê-las aqui
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  texto: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 10,
  },
  subtexto: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});