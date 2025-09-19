import { Button } from "../componentes/Button";
import { router } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  function rotasUsuario() {
    router.push("./usuario");
  }

  function rotasDados() {
    router.push("./dados");
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image style={styles.imagem} source={require('./minha_foto.png')} />
        <Text style={styles.boasVindas}>👋 Bem-vindo(a) à aplicação!</Text>

        <View style={styles.botoes}>
          <Button title="Usuário" onPress={rotasUsuario} />
          <Button title="Dados Pessoais" onPress={rotasDados} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e0f7fa",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 5,
  },
  imagem: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 15,
  },
  boasVindas: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#00796b",
    textAlign: "center",
    marginBottom: 20,
  },
  botoes: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
    width: "100%",
  },
});