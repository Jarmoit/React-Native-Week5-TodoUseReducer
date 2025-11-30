import React from 'react';
import { View, Pressable, StyleSheet, Text } from 'react-native';
import { TextInput } from 'react-native-paper';

interface ListInputProps {
  input: string;
  setInput: (text: string) => void;
  addItem: () => void;
}

export default function ListGiveInput({ input, setInput, addItem }: ListInputProps) {
  return (
    <View style={styles.inputRow}>
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder="Add a new task"
        placeholderTextColor="#888"
        underlineColor="transparent"
      />
      <Pressable onPress={addItem}>
        <Text style={styles.button}>Add</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 0,
    width: '90%',
    marginBottom: 10,
  },
  input: {
    flex: 1,
    marginRight: 10,
    backgroundColor: '#fff',
    
    elevation: 0,
    color: '#000',
    borderRadius: 8,
    
    
  },
  button: {
    fontSize: 20,
    color: '#fff',
    backgroundColor: '#3e5',
    padding: 14,
    borderRadius: 8,
  },
});