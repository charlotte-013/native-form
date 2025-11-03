import Checkbox from 'expo-checkbox'
import React from 'react'
import { useController } from 'react-hook-form'
import { Text, View } from 'react-native'

type CustomCheckboxProps = {
   label?: string,
   name: string
}

const CustomCheckbox = ({ label, name }: CustomCheckboxProps) => {
   const {field: {value, onChange}} = useController({name})
   return (
      <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center' }}>
         <Checkbox value={value} onValueChange={onChange} color={value ? 'black' : undefined}/>
         <Text>{label}</Text>
      </View>
   )
}

export default CustomCheckbox