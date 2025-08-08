import { api } from '@/convex/_generated/api';
import { useTheme } from '@/hooks/useTheme';
import { useMutation, useQuery } from 'convex/react';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Index = () => {
  const { toggleDarkMode } = useTheme();

  const todos = useQuery(api.todos.getTodos)
  console.log("Todos:", todos)

  const addTodo = useMutation(api.todos.addTodo);
  
  return (
    <View style={styles.container}>
      <Text>This is a main page of the todos application.</Text>
      <TouchableOpacity
        onPress={toggleDarkMode}
      >
        <Text>Toggle Mode</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => addTodo({text: "walk the dog."})}
      >
        <Text>Add todo</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 4,
    justifyContent: "center",
    alignItems: "center"
  }
})