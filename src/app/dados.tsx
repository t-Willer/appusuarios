import { Button } from "../componentes/Button";
import { View, StyleSheet, Text, Alert } from "react-native";
import { router } from "expo-router";
import { Input } from "../componentes/Input";
import { useState } from "react";

export default function DadosPessoais() {
    const [endereco, setEndereco] = useState("");
    const [cidade, setCidade] = useState("");
    const [estado, setEstado] = useState("");
    const [dadosSalvos, setDadosSalvos] = useState<{ endereco: string, cidade: string, estado: string } | null>(null);

    function visualizar() {
        if (endereco.trim() === "" && cidade.trim() === "" && estado.trim() === "") {
            Alert.alert("Aviso", "Por favor preencha os campos");
            setDadosSalvos(null);
        } else {
            setDadosSalvos({ endereco, cidade, estado });
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.titulo}>Dados Pessoais</Text>
                <Input
                    placeholder="Digite seu Endereço:"
                    onChangeText={setEndereco}
                    value={endereco}
                    style={styles.input}
                />
                <Input
                    placeholder="Digite sua Cidade:"
                    onChangeText={setCidade}
                    value={cidade}
                    style={styles.input}
                />
                <Input
                    placeholder="Digite seu Estado:"
                    onChangeText={setEstado}
                    value={estado}
                    style={styles.input}
                />

                {dadosSalvos && (
                    <View style={styles.resultCard}>
                        <Text style={styles.resultado}>
                            Endereço: {dadosSalvos.endereco}{"\n"}
                            Cidade: {dadosSalvos.cidade}{"\n"}
                            Estado: {dadosSalvos.estado}
                        </Text>
                    </View>
                )}

                <View style={styles.botoes}>
                    <Button title="Visualizar" onPress={visualizar} />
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