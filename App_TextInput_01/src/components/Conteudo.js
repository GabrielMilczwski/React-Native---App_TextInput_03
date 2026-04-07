import React, { useState } from 'react';
import { View, Text, TextInput, TouchableHighlight, Image, StyleSheet } from 'react-native';

const personagens = [
  {
    nome: 'Florzinha',
    imagem: require('../../assets/florzinha.png'),
  },
  {
    nome: 'Docinho',
    imagem: require('../../assets/docinho.png'),
  },
  {
    nome: 'Lindinha',
    imagem: require('../../assets/lindinha.png'),
  },
];

function Conteudo() {
  const [indiceAtual, setIndiceAtual] = useState(
    Math.floor(Math.random() * personagens.length)
  );
  const [textoDigitado, setTextoDigitado] = useState('');
  const [mensagem, setMensagem] = useState('');

  function verificar() {
    const nomeCorreto = personagens[indiceAtual].nome.toLowerCase();
    const nomeDigitado = textoDigitado.trim().toLowerCase();

    if (nomeDigitado === nomeCorreto) {
      setMensagem('Acertou!');
    } else {
      setMensagem('Errou! Tente novamente.');
    }
  }

  function proximo() {
    const proximoIndice = (indiceAtual + 1) % personagens.length;
    setIndiceAtual(proximoIndice);
    setTextoDigitado('');
    setMensagem('');
  }

  return (
    <View style={estilos.conteudo}>
      <Text style={estilos.titulo}>Acerte o Personagem</Text>

      <View style={estilos.imagemContainer}>
        <Image
          source={personagens[indiceAtual].imagem}
          style={estilos.imagem}
          resizeMode="contain"
        />
      </View>

      <TextInput
        style={estilos.entradaTexto}
        placeholder="Digite o nome do personagem"
        onChangeText={setTextoDigitado}
        value={textoDigitado}
      />

      <TouchableHighlight
        style={estilos.botaoVerificar}
        underlayColor="#218838"
        onPress={verificar}
      >
        <Text style={estilos.textoBotao}>Verificar</Text>
      </TouchableHighlight>

      {mensagem !== '' && (
        <Text style={estilos.mensagem}>{mensagem}</Text>
      )}

      <TouchableHighlight
        style={estilos.botaoProximo}
        underlayColor="#0a5561"
        onPress={proximo}
      >
        <Text style={estilos.textoBotao}>Próximo</Text>
      </TouchableHighlight>
    </View>
  );
}

const estilos = StyleSheet.create({
  conteudo: {
    flex: 1,
    backgroundColor: '#3e85a7',
    alignItems: 'center',
    padding: 15,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 15,
  },
  imagemContainer: {
    width: 220,
    height: 220,
    borderWidth: 3,
    borderColor: '#333',
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  imagem: {
    width: 200,
    height: 200,
  },
  entradaTexto: {
    height: 45,
    width: '80%',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    fontSize: 16,
    marginBottom: 12,
    borderRadius: 4,
  },
  botaoVerificar: {
    backgroundColor: '#28a745',
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 6,
    marginBottom: 8,
  },
  botaoProximo: {
    backgroundColor: '#073d46',
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 6,
    marginTop: 8,
  },
  textoBotao: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  mensagem: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginVertical: 8,
  },
});

export default Conteudo;