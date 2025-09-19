import { Button } from "../componentes/Button";
import { View, StyleSheet, Text, Alert } from "react-native";
import { router } from "expo-router";
import { Input } from "../componentes/Input";
import { useState } from "react";

export default function Usuario() {
  const [nome, setNome] = useState("");
  const [sobreNome, setSobreNome] = useState("");
  const [idade, setIdade] = useState("");
  const [dadosSalvos, setDadosSalvos] = useState<{nome: string, sobreNome: string, idade: string} | null>(null);

  function salvar() {
    if (nome.trim() === "" && sobreNome.trim() === "" && idade.trim() === "") {
        Alert.alert("Aviso", "Por favor preencha os campos");
        setDadosSalvos(null);
      } else {
        setDadosSalvos({ nome, sobreNome, idade });
      }
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>Dados do Usuário</Text>

        <Input
          placeholder="Digite seu nome:"
          onChangeText={setNome}
          value={nome}
          style={styles.input}
        />
        <Input
          placeholder="Digite seu Sobrenome:"
          onChangeText={setSobreNome}
          value={sobreNome}
          style={styles.input}
        />
        <Input
          placeholder="Digite sua Idade:"
          onChangeText={setIdade}
          value={idade}
          keyboardType="numeric"
          style={styles.input}
        />

        {dadosSalvos && (
          <View style={styles.resultCard}>
            <Text style={styles.resultado}>
              Olá, {dadosSalvos.nome} {dadosSalvos.sobreNome}, você tem {dadosSalvos.idade} anos.
            </Text>
          </View>
        )}

        <View style={styles.botoes}>
          <Button title="Salvar" onPress={salvar} />
          <Button title="Voltar" onPress={() => router.back()} />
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
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 5,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#00796b",
    marginBottom: 15,
    textAlign: "center",
  },
  input: {
    marginVertical: 8,
    borderRadius: 10,
    paddingHorizontal: 10,
    backgroundColor: "#f1f1f1",
  },
  resultCard: {
    marginVertical: 15,
    padding: 15,
    backgroundColor: "#b2dfdb",
    borderRadius: 10,
  },
  resultado: {
    fontSize: 16,
    color: "#004d40",
    textAlign: "center",
  },
  botoes: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginTop: 10,
  },
});