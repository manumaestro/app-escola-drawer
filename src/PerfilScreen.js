import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PerfilScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.avatar}>👩‍🎓💖</Text>

            <Text style={styles.nome}>Manuela Maestro</Text>
            <Text style={styles.info}>Turma: 2TDS1</Text>
            <Text style={styles.info}>Curso: Desenvolvimento de Sistemas</Text>

            <Text style={styles.frase}>
                "Determinada, focada e pronta pra conquistar tudo 🚀💅"
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#FFF0F8',
    },
    avatar: {
        fontSize: 90,
        marginBottom: 20,
    },
    nome: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#FF1493',
    },
    info: {
        fontSize: 16,
    },
    frase: {
        marginTop: 15,
        textAlign: 'center',
        fontStyle: 'italic',
    },
});
