import { CommonActions, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react'
import { Button, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../theme/appTheme';

//Navegación por hooks de navegación
export const Screen2 = () => {
    const navigation = useNavigation();

    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [resultado, setResultado] = useState('');

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Formulario</Text>
            <Button title='Regresar'
                onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Pantalla1' }))}></Button>
        </View>
    )
}
