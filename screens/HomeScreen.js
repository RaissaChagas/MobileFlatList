import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

// Array de dados com personagens de Sailor Moon
const personagens = [
  {
    id: '1',
    nome: 'Sailor Moon',
    nomeReal: 'Usagi Tsukino',
    imagem: require('../assets/sailor1.png'),
    descricao: 'Líder das Sailor Guardians, guerreira do amor e da justiça que luta usando o poder da lua.',
    cor: '#FFD700',
  },
  {
    id: '2',
    nome: 'Sailor Mercury',
    nomeReal: 'Ami Mizuno',
    imagem: require('../assets/sailor2.png'),
    descricao: 'Guerreira da água e do gelo, conhecida por sua inteligência e estratégias de batalha.',
    cor: '#00BFFF',
  },
  {
    id: '3',
    nome: 'Sailor Mars',
    nomeReal: 'Rei Hino',
    imagem: require('../assets/sailor3.png'),
    descricao: 'Guerreira do fogo e da paixão, possui poderes psíquicos e é sacerdotisa de um templo.',
    cor: '#DC143C',
  },
  {
    id: '4',
    nome: 'Sailor Jupiter',
    nomeReal: 'Makoto Kino',
    imagem: require('../assets/sailor4.png'),
    descricao: 'Guerreira do trovão e da coragem, conhecida por sua força física e habilidades culinárias.',
    cor: '#228B22',
  },
  {
    id: '5',
    nome: 'Sailor Venus',
    nomeReal: 'Minako Aino',
    imagem: require('../assets/sailor5.png'),
    descricao: 'Guerreira do amor e da beleza, líder das Sailor Guardians antes de Sailor Moon aparecer.',
    cor: '#FF8C00',
  },
  {
    id: '6',
    nome: 'Sailor Chibi Moon',
    nomeReal: 'Chibiusa',
    imagem: require('../assets/sailor6.png'),
    descricao: 'Pequena Lady, filha de Sailor Moon vinda do futuro, aprendiz de guerreira lunar.',
    cor: '#FF69B4',
  },
];

export default function HomeScreen() {
  const [expandido, setExpandido] = useState(null);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: item.cor, borderLeftWidth: 5 }]}
      onPress={() => setExpandido(expandido === item.id ? null : item.id)}
      activeOpacity={0.7}
    >
      <Image
        source={item.imagem }
        style={styles.imagem}
        resizeMode="cover"
      />
      <View style={styles.conteudo}>
        <Text style={[styles.nome, { color: item.cor }]}>{item.nome}</Text>
        <Text style={styles.nomeReal}>{item.nomeReal}</Text>
        {expandido === item.id && (
          <View style={styles.detalhes}>
            <Text style={styles.descricao}>{item.descricao}</Text>
            <TouchableOpacity 
              style={[styles.botao, { backgroundColor: item.cor }]}
            >
              <Text style={styles.botaoTexto}>Ver Mais Detalhes</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      
      <View style={styles.banner}>
        <Text style={styles.bannerTitulo}>Sailor Guardians</Text>
        <Text style={styles.bannerSubtitulo}>Guerreiras da Lua e da Justiça</Text>
      </View>

      <FlatList
        data={personagens}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  banner: {
    backgroundColor: '#1a1a2e',
    padding: 20,
    marginBottom: 10,
    alignItems: 'center',
  },
  bannerTitulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  bannerSubtitulo: {
    fontSize: 16,
    color: '#fff',
    marginTop: 5,
  },
  lista: {
    padding: 15,
    paddingBottom: 80,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 15,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imagem: {
    width: 120,
    height: 120,
  },
  conteudo: {
    flex: 1,
    padding: 15,
    justifyContent: 'center',
  },
  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 3,
  },
  nomeReal: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    marginBottom: 5,
  },
  detalhes: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingTop: 10,
  },
  descricao: {
    fontSize: 13,
    color: '#333',
    lineHeight: 20,
    marginBottom: 10,
  },
  botao: {
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
});