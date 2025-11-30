import React from 'react'
import { Appbar } from 'react-native-paper';
import { StyleSheet, Text, View } from 'react-native';

type Props = {}

export default function Header({}: Props) {
  return (
    <View style={styles.headerContainer}>
      <Appbar.Header style={styles.appbar}>
        <Appbar.Content 
          title="Simple Todo" 
          titleStyle={{ textAlign: 'center', width: '100%', color: '#fff' }}
        />
      </Appbar.Header>
    </View>
  )
}

const styles = StyleSheet.create({
  headerContainer: {
    width: '100%',
    paddingTop: 0,
    
  },
  appbar: {
    width: '100%',
    backgroundColor: '#45e',
  },
});