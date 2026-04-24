import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TarefaScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>📝 Tarefas</Text>

            <View style={styles.card}>
                <Text style={styles.tituloTarefa}>✅ Entregar atividade de lógica</Text>
                <Text>Prazo: amanhã</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.tituloTarefa}>⏳ Revisar navegação Drawer</Text>
                <Text>Status: pendente</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.tituloTarefa}>📖 Estudar React Native</Text>
                <Text>Status: em andamento</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#FFE4F0',
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#FF1493',
    },
    card: {
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        borderLeftWidth: 6,
        borderLeftColor: '#FF1493',
        elevation: 3,
    },
    tituloTarefa: {
        fontWeight: 'bold',
    },
});
