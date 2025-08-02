import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const index = () => {
  const { toggleDarkMode } = useTheme();
  
  return (
    <View style={styles.container}>
      <Text>This is a main page of the todos application.</Text>
      <TouchableOpacity
        onPress={toggleDarkMode}
      >
        <Text>Toggle Mode</Text>
      </TouchableOpacity>
    </View>
  )
}

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 4,
    justifyContent: "center",
    alignItems: "center"
  }
})