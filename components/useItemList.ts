import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo } from '../hooks/useTodos';


const STORAGE_KEY = 'WK4_LIST_ITEMS';

export function useItemList() {
  const [items, setItems] = useState<Todo[]>([]);
  const [input, setInput] = useState<string>('');

  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) setItems(JSON.parse(json));
      } catch (e) {}
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  return { items, input, setInput};
}