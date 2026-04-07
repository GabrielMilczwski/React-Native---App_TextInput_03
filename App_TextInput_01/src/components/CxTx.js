import React from 'react';
import { TextInput } from 'react-native';
import { estilos } from '../styleSheet/estilos';

function CxTx({ placeholder, keyboardType, maxLength, editable, secureTextEntry, multiline, autoCapitalize }) {
  return (
    <TextInput
      style={[estilos.entradaTexto, multiline && estilos.entradaTextoMultiline]}
      placeholder={placeholder}
      keyboardType={keyboardType || 'default'}
      maxLength={maxLength}
      editable={editable !== undefined ? editable : true}
      secureTextEntry={secureTextEntry || false}
      multiline={multiline || false}
      autoCapitalize={autoCapitalize || 'none'}
    />
  );
}

export default CxTx;
