import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { Provider as PaperProvider } from 'react-native-paper';
import { useState, useEffect } from 'react';


import ListGiveInput from './components/ListGiveInput';
import ListOutput from './components/ListOutput';
import Header from './components/Header';
//import { useItemList } from './components/useItemList';
import { useTodos } from './hooks/useTodos'; 

export default function App() {
  const [input, setInput] = useState('');
  const { todos, addTodo, toggleTodo } = useTodos();

  return (
    <PaperProvider>
      <View style={styles.container}>
        <Header />
        <ListGiveInput input={input} setInput={setInput} addItem={() => { addTodo(input); setInput(''); }} />
        <ListOutput items={todos} toggleCrossed={toggleTodo} />
        <StatusBar style="auto" />
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eee',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 0,
    minHeight: 0,
  },
});