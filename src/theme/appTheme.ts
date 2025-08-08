import { StyleSheet } from "react-native";

// Estilos globales
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f9fafd'
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 20,
        textAlign: 'center',
    },
    image: {
        width: '85%',
        resizeMode: 'cover',
        marginBottom: 25,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: '#dcdde1',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
    },
    inputText: {
        backgroundColor: '#ecf0f1',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 12,
        width: '85%',
        fontSize: 16,
        marginVertical: 8,
        borderWidth: 1,
        borderColor: '#bdc3c7',
        color: '#2c3e50',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    buttonContainer: {
        marginVertical: 12,
        width: '85%',
        borderRadius: 12,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        elevation: 3,
    },
    resultText: {
        fontSize: 18,
        marginTop: 15,
        color: '#27ae60',
        fontWeight: 'bold',
        textAlign: 'center',
    }
});