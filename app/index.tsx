import { View, TouchableOpacity, Image, StyleSheet, Text } from 'react-native'
import { router } from 'expo-router'

export default function Index() {
    return (
        <View style={styles.container}>

            {/* Imagem principal / banner */}
            <Image
                style={styles.image}
                source={require('../assets/images/eu.jpg')}
            />

            {/* Menu de categorias */}
            <View style={styles.menu}>

                <TouchableOpacity
                    style={[styles.botao, { backgroundColor: '#e63946' }]}
                    onPress={() => router.push('/hamburguer/lista')}>
                    <Text style={styles.emoji}>🍔</Text>
                    <Text style={styles.textoBotao}>Sanduíches</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.botao, { backgroundColor: '#f4a261' }]}
                    onPress={() => router.push('/pizzas/lista')}>
                    <Text style={styles.emoji}>🍕</Text>
                    <Text style={styles.textoBotao}>Pizzas</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.botao, { backgroundColor: '#2a9d8f' }]}
                    onPress={() => router.push('/bebidas/lista')}>
                    <Text style={styles.emoji}>🥤</Text>
                    <Text style={styles.textoBotao}>Bebidas</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.botao, { backgroundColor: '#e9c46a' }]}
                    onPress={() => router.push('/doces/lista')}>
                    <Text style={styles.emoji}>🍰</Text>
                    <Text style={styles.textoBotao}>Doces</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.botao, { backgroundColor: '#e9c46a' }]}
                    onPress={() => router.push('/outros/lista')}>
                    <Text style={styles.emoji}>🎉</Text>
                    <Text style={styles.textoBotao}>Outros</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
    },
    image: {
        width: '100%',
        height: 300,
        resizeMode: 'cover',
    },
    menu: {
        flex: 1,
        width: '100%',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
        padding: 24,
    },
    botao: {
        width: '44%',
        height: 110,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    emoji: {
        fontSize: 36,
        marginBottom: 6,
    },
    textoBotao: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
})
