import { CommonActions, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react'
import { Button, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../theme/appTheme';
import { InputComponent } from '../components/InputComponent';

//Navegación por hooks de navegación
export const Screen2 = () => {
    const navigation = useNavigation();

    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [resultado, setResultado] = useState('');

    const dividir = () => {
        const n1 = parseFloat(num1);
        const n2 = parseFloat(num2);

        if(isNaN(n1) || isNaN(n2)){
            setResultado('Por favor ingrese ambos numeros');
            return;
        }

        if(n1 === 0 && n2 === 0){
            setResultado('Indeterminación');
        }else if(n2 === 0){
            setResultado('No existe división para cero');
        }else{
            setResultado(`Resultado: ${n1 / n2}`);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Formulario</Text>
            <InputComponent placeholder='Numero 1' keyboardType='numeric'
            onChangeText={setNum1} value={num1}></InputComponent>
            <InputComponent placeholder='Numero 2' keyboardType='numeric'
            onChangeText={setNum2} value={num2}></InputComponent>
            <View style={styles.buttonContainer}>
                <Button title='Dividir' onPress={dividir} color='#2980b9'></Button>
            </View>
            {resultado.length > 0 && (
                <Text style={styles.resultText}>{resultado}</Text>
            )}
            <View style={styles.buttonContainer}>
                <Button title='Regresar' color='#2980b9'
                onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Pantalla1' }))}></Button>
            </View>
        </View>
    )
}
