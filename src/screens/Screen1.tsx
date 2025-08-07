import { CommonActions, useNavigation } from '@react-navigation/native';
import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../theme/appTheme';

//Navegación por hooks de navegación
export const Screen1 = () => {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Pantalla2' }))}>
                <Text style={styles.title}>Acceder</Text>
            </TouchableOpacity>
        </View>
    )
}
