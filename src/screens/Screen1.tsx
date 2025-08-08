import { CommonActions, useNavigation } from '@react-navigation/native';
import React from 'react'
import { Button, Image, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../theme/appTheme';

//Navegación por hooks de navegación
export const Screen1 = () => {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bienvenido!</Text>
            <Image source={require('../image/aplicaciones-moviles.jpg')} style={styles.image}></Image>
            <View style={styles.buttonContainer}>
                <Button title='Acceder' color='#2980b9'
                onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Pantalla2' }))}></Button>
            </View>
        </View>
    )
}
