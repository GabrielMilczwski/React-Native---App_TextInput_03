import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { estilos } from './src/styleSheet/estilos';
import CxTx from './src/components/CxTx';

const campos = [
  {
    label: 'Campo Nome:',
    placeholder: 'Digite seu nome',
    keyboardType: 'default',
    maxLength: 30,
    autoCapitalize: 'characters',
  },
  {
    label: 'Campo Idade:',
    placeholder: 'Qual a sua idade?',
    keyboardType: 'numeric',
    maxLength: 2,
  },
  {
    label: 'Campo CPF:',
    placeholder: 'CPF:999.999.999-00',
    editable: false,
  },
  {
    label: 'Campo Email:',
    placeholder: 'Digite seu e-mail',
    keyboardType: 'email-address',
  },
  {
    label: 'Campo Celular:',
    placeholder: 'Digite seu número celular:',
    keyboardType: 'phone-pad',
  },
  {
    label: 'Campo Observação:',
    placeholder: 'Observações:',
    multiline: true,
    maxLength: 200,
  },
  {
    label: 'Campo Senha:',
    placeholder: 'Digite sua senha',
    secureTextEntry: true,
    maxLength: 5,
  },
];

export default function App() {
  return (
    <View style={estilos.fundo}>
      <View style={estilos.cabecalho}>
        <Text style={estilos.cabSubTitulo}>Aula 06 - Desafio 02</Text>
        <Text style={estilos.cabTexto}>Componente InputText</Text>
      </View>

      <View style={estilos.conteudo}>
        <Text style={estilos.paragrafo}>Verifique o Formulário abaixo:</Text>
        <ScrollView>
          {campos.map((campo, index) => (
            <CxTx
              key={index}
              placeholder={campo.placeholder}
              keyboardType={campo.keyboardType}
              maxLength={campo.maxLength}
              editable={campo.editable}
              secureTextEntry={campo.secureTextEntry}
              multiline={campo.multiline}
              autoCapitalize={campo.autoCapitalize}
            />
          ))}
        </ScrollView>
      </View>
    </View>
  );
}
