import React from 'react';
import { StyleSheet, Text, FlatList, Pressable } from 'react-native';

interface Item {
  id: string;
  name: string;
  crossed?: boolean;
}

interface ListOutputProps {
  items: Item[];
  toggleCrossed: (id: string) => void;
}

export default function ListOutput({ items, toggleCrossed }: ListOutputProps) {
  return (
    <FlatList
      data={items}
      style={styles.list}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <Pressable onPress={() => toggleCrossed(item.id)}>
          <Text
            style={[
              styles.itemText,
              {textDecorationLine: item.crossed ? "line-through" : "none",
                color: item.crossed ? "grey" : "#000",
                backgroundColor: item.crossed ? "#eef" : "#fff"
               }
            ]}
          >
            {item.name}
          </Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    width: '90%',
    alignContent: 'center',
    backgroundColor: '#f2f2f2',
  },
  itemText: {
    flexDirection: 'row',
    alignItems: 'center',   
    borderRadius: 2,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,


  },
});