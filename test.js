import React, {useState, useEffect} from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'react-native-web';

export default function App() {
  // Estados: o que o usuário digita e o nome salvo
  const [nome, setNome] = useState('');
  const [nomeSalvo, setNomeSalvo] = useState('');

  //Busca o nome salvo ao iniciar o app
  useEffect(() => {
    async function buscarNome() {
        const nomeGuardado = await AsyncStorage.getItem('nomeUsuario');
        if (nomeGuardado) {
          setNomeSalvo(nomeGuardado);
        }
    }
    buscarNome();
  }, []);

  // Função para salvar o nome no AsyncStorage
  const salvarNome = async () => {
    if (nome === '') {
      alert('Digite um nome antes de salvar.');
      return;
    }
    await AsyncStorage.setItem('nomeUsuario', nome);
    setNomeSalvo(nome);
    setNome(''); // Limpa o campo de entrada
    alert('Nome salvo com sucesso!');
};
return (
  <View style={styles.container}>
    <StatusBar barStyle="dark-content" background="#fff"/>
    <Text style={styles.titulo}>Salvar Nome com AsyncStorage</Text>
    {/*Mostra o nome salvo, se houver*/}
    <Text style={styles.texto}>
    {nomeSalvo ? `Olá, ${nomeSalvo}` : `Nenhum nome salvo` }
    </Text>
    {/*Campo de entrada para o nome*/}
    <TextInput
      style={styles.input}
      placeholder="Digite seu nome"
      value={nome}
      onChangeText={setNome}
    />
    {/*Botão para salvar o nome*/}
    <Button title="Salvar Nome" onPress={salvarNome} />
  </View>
)
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  texto: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
});