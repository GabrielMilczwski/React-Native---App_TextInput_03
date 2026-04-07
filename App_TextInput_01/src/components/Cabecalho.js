import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function Cabecalho() {
  return (
    <View style={estilos.cabecalho}>
      <Text style={estilos.cabTitulo}>Capitulo 06 - Componentes UI</Text>
      <Text style={estilos.cabSubTitulo}>TouchableHighlight || TextInput</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  cabecalho: {
    backgroundColor: '#534e4e',
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
  },
  cabTitulo: {
    fontSize: 14,
    color: 'white',
  },
  cabSubTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default Cabecalho;