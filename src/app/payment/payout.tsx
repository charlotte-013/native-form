import { router } from 'expo-router'
import React from 'react'
import { StyleSheet, View } from 'react-native'
import CustomButton from '../../components/custom-button'
import CustomInput from '../../components/custom-input'
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { Payout, PayoutSchema } from '../../types/payout-schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useSummary } from '../../contexts/SummaryProvider'
import CustomCheckbox from '../../components/custom-checkbox'

const PayoutScreen = () => {
   const {setPayoutInfo, payoutInfo} = useSummary();
   const form = useForm<Payout>({
      resolver: zodResolver(PayoutSchema),
      defaultValues: payoutInfo
   });
   const onNext: SubmitHandler<Payout> = (data) => {
      setPayoutInfo(data)
      router.push('/payment/summary')
   }
   return (
      <View style={styles.container}>
         <FormProvider {...form}>
            <CustomInput name="cardnumber" label='Card Number' inputMode='numeric'/>
            <View style={{ flexDirection: 'row', gap: 5 }}>
               <CustomInput name="expiry" label='Expiry Date' style={{ flex: 1 }}/>
               <CustomInput name="cvv" label='CVV' style={{ flex: 1 }} inputMode='numeric'/>
            </View>
            <CustomCheckbox name='savecard' label='Save this payment information'/>
            <CustomButton title='Go to Order' onPress={form.handleSubmit(onNext)} style={styles.button} />
         </FormProvider>
      </View>
   )
}

const styles = StyleSheet.create({
   container: {
      flex: 1,
      backgroundColor: '#fff',
      padding: 10
   },
   button: {
      marginTop: 'auto',
      marginBottom: 20
   }
});


export default PayoutScreen