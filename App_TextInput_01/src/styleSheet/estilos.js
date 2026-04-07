import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
  },
  cabecalho: {
    backgroundColor: 'lightgray',
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    flex: 0.18,
  },
  cabSubTitulo: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  cabTexto: {
    fontSize: 18,
    color: 'blue',
  },
  conteudo: {
    flex: 0.82,
    backgroundColor: 'white',
    marginTop: 10,
  },
  paragrafo: {
    marginTop: 15,
    padding: 10,
    fontSize: 16,
  },
  entradaTexto: {
    height: 45,
    width: '95%',
    borderWidth: 1,
    borderColor: '#222',
    marginHorizontal: 10,
    marginTop: 8,
    fontSize: 16,
    padding: 10,
    borderRadius: 4,
  },
  entradaTextoMultiline: {
    height: 90,
    textAlignVertical: 'top',
  },
});

export { estilos };
