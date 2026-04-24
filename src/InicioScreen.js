import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function InicioScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>💖 Portal do Aluno</Text>
            <Text style={styles.texto}>Bem-vindo(a)!</Text>

            <Text style={styles.descricao}>
                Organize suas disciplinas, tarefas e sua vida escolar de forma prática, rápida e
                estilosa 💅✨
            </Text>

            <Button title="Abrir Menu 💕" onPress={() => navigation.openDrawer()} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF0F8',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#FF1493',
    },
    texto: {
        fontSize: 18,
        marginBottom: 10,
    },
    descricao: {
        textAlign: 'center',
        fontSize: 16,
    },
});
