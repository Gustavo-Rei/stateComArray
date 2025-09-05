import {Text, SafeAreaView, StyleSheet, View, Button} from "react-native";
import { useState } from "react";

const App = () => {
  const [ingredients, setIngredients] = useState<string[]>([
    'farinha',
    'ovo',
    'corante',
    'açucar'
  ]);
  const handleNewIngredient = () =>{
    let cloneIngredients = [...ingredients];
    cloneIngredients.push('fermento');
    setIngredients(cloneIngredients);
  }
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}> Receituário</Text>
      <View>
        {ingredients.map((item, index)=>(
          <Text key={index} style={styles.item}>{item}</Text>
        ))}
      </View>
      <Button title="Adicionar ingredientes" onPress={handleNewIngredient} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create ({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    color: 'purple',
    textAlign: 'center',
    marginTop: 20,
  },
  item: {
    fontSize: 17,
    color: '#000'
  }
});

export default App;