import { CommonActions, useNavigation } from '@react-navigation/native';
import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../theme/appTheme';

//Navegación por hooks de navegación
export const Screen2 = () => {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Formulario</Text>
            {/* <TouchableOpacity onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Pantalla2' }))}>
                <Text>Ir a pantalla 2</Text>
            </TouchableOpacity> */}
        </View>
    )
}
