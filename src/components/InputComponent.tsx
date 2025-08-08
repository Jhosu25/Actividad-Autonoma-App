import React from 'react'
import { KeyboardTypeOptions, StyleSheet } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';


interface Props {
    placeholder: string;
    keyboardType: KeyboardTypeOptions;
    value: string;
    onChangeText: (text: string) => void;
}

export const InputComponent = ({placeholder, keyboardType, value, onChangeText }:Props) => {
    return (
        <TextInput
            placeholder={placeholder}
            keyboardType={keyboardType}
            value={value}
            onChangeText={onChangeText}
            style={styles.inputText}
        ></TextInput>
    )
}

const styles=StyleSheet.create({
    inputText:{
        backgroundColor: '#f1f4f5',
        paddingHorizontal: 20,
        borderRadius: 10
    }
})
