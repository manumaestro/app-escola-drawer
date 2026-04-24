import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DisciplinaScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>📚 Disciplinas</Text>

            <View style={styles.cardFavorito}>
                <Text style={styles.texto}>⭐ Matemática (Favorita)</Text>
            </View>

            <View style={styles.card}>
                <Text>Português</Text>
            </View>

            <View style={styles.card}>
                <Text>Banco de Dados</Text>
            </View>

            <View style={styles.card}>
                <Text>React Native</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#FFF5FA',
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#FF1493',
    },
    card: {
        backgroundColor: '#FFD1E8',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
    },
    cardFavorito: {
        backgroundColor: '#FFB6D9',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        borderWidth: 2,
        borderColor: '#FF1493',
    },
    texto: {
        fontWeight: 'bold',
    },
});
