import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function Rodape() {
  const hoje = new Date();
  const dia = String(hoje.getDate()).padStart(2, '0');
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  const ano = hoje.getFullYear();
  const dataFormatada = `${dia}/${mes}/${ano}`;

  return (
    <View style={estilos.rodape}>
      <Text style={estilos.textoNome}>Gabriel, filippi, jean</Text>
      <Text style={estilos.textoData}>{dataFormatada}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  rodape: {
    backgroundColor: '#c0a0a0',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    paddingHorizontal: 20,
  },
  textoNome: {
    fontSize: 14,
    color: '#333',
    fontWeight: 'bold',
  },
  textoData: {
    fontSize: 14,
    color: '#333',
  },
});

export default Rodape;