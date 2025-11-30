import { useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Todo {
  id: string;
  name: string;
  crossed?: boolean;
}

type Action =
  | { type: 'ADD'; name: string }
  | { type: 'TOGGLE'; id: string }
  | { type: 'SET'; todos: Todo[] };

const STORAGE_KEY = 'WK4_LIST_ITEMS';

function todosReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'ADD':
      return [
        ...state,
        { id: Date.now().toString(), name: action.name, crossed: false },
      ];
    case 'TOGGLE':
      return state.map(todo =>
        todo.id === action.id ? { ...todo, crossed: !todo.crossed } : todo
      );
    case 'SET':
      return action.todos;
    default:
      return state;
  }
}

export function useTodos() {
  const [todos, dispatch] = useReducer(todosReducer, []);

  //Lataa tallennetut tehtävät
  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) {
          dispatch({ type: 'SET', todos: JSON.parse(json) });
        }
      } catch (e) {}

    })();
  }, []);

  //Kuuntele ja tallenna muutokset
  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (name: string) => {
    if (name.trim()) {
      dispatch({ type: 'ADD', name: name.trim() });
    }
  };

  const toggleTodo = (id: string) => {
    dispatch({ type: 'TOGGLE', id });
  };

  return { todos, addTodo, toggleTodo };
}