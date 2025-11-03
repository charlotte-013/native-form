import React from 'react'
import { useController } from 'react-hook-form';
import { StyleSheet, TextInput, View, Text, ViewStyle, StyleProp, TextInputProps } from 'react-native';

type CustomInputProps = {
   label: string;
   style?: StyleProp<ViewStyle>;
   name: string
} & TextInputProps

const CustomInput = ({ label, style, name, ...textInputProps }: CustomInputProps) => {
   const {field: {onChange, onBlur, value}, fieldState: {error}} = useController({name});
   return (
      <View style={style}>
         {label && <Text style={styles.label}>{label}</Text>}
         <TextInput style={[styles.input, error?.message && styles.errorInput]} {...textInputProps} value={value} onChangeText={onChange} onBlur={onBlur} />
         <Text style={styles.error}>{error?.message}</Text>
      </View>
   )
}

const styles = StyleSheet.create({
   input: {
      borderWidth: 1,
      borderColor: 'slategrey',
      borderRadius: 5,
      padding: 10,
      marginTop: 5,
      marginBottom: 2
   },
   errorInput: {
      borderColor: 'red'
   },
   label: {
      fontWeight: 600,
      color: 'dimgray'
   },
   error: {
      color: 'red', 
   }
});

export default CustomInput