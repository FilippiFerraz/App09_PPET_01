import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function Details({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TELA DETAILS</Text>
      <Text style={styles.subtitle}>
        Digite seu nome e clique no botão para voltar para a tela Home e passar o nome digitado para ela.
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu Nome"
      />
      <Button
        title="Voltar"
        color="#841584"
        onPress={() => navigation.navigate('Home')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    backgroundColor: '#5bc8e8',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 13,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 4,
    padding: 8,
    width: 200,
    backgroundColor: '#fff',
  },
});