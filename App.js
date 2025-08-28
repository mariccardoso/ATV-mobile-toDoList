import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [tarefas, setTarefas] = useState([]);

  // Carregar tarefas do AsyncStorage ao iniciar o app
  useEffect(() => {
    const carregarTarefas = async () => {
      const tarefasArmazenadas = await AsyncStorage.getItem('tarefas');
      if (tarefasArmazenadas) {
        setTarefas(JSON.parse(tarefasArmazenadas));
      }
    };
    carregarTarefas();
  }, []);

  // Salvar tarefas no AsyncStorage
  const salvarTarefas = async () => {
    if (tarefas === '') {
        alert('Digite uma tarefa antes de salvar.');
        return;
    }
    await AsyncStorage.setItem('tarefas', tarefas);
    setTarefas(tarefas);
    setTarefa(''); // Limpa o campo de entrada
    alert('Tarefas salvas com sucesso!');
  };

  // Remover uma tarefa
  const removeTarefa = (index) => {
    const newTarefas = tarefas.filter((_, i) => i !== index);
    setTarefas(newTarefas);
    salvarTarefas(newTarefas);
  };

  // Limpar todas as tarefas
  const clearAllTarefas = async () => {
    await AsyncStorage.removeItem('tarefas');
    setTarefas([]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Tarefas</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite uma nova tarefa"
        value={tarefa}
        onChangeText={setTarefa}
      />
      <Button title="Adicionar" onPress={salvarTarefas} />
      {tarefas.length === 0 ? (
        <Text style={styles.noTarefas}>Nenhuma tarefa adicionada.</Text>
      ) : (
        <FlatList
          data={tarefas}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.tarefaContainer}>
              <Text style={styles.tarefa}>{item}</Text>
              <TouchableOpacity onPress={() => removeTarefa(index)}>
                <Text style={styles.delete}>Excluir</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
      <Button title="Limpar Tudo" onPress={clearAllTarefas} color="red" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  tarefaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  tarefa: {
    fontSize: 16,
  },
  delete: {
    color: 'red',
    fontWeight: 'bold',
  },
  noTarefas: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#888',
  },
});