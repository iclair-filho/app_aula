import { Button } from '@/src/components/Button'
import { Input } from '@/src/components/Input'
import { StyleSheet, Text, View } from 'react-native'

export default function Cadastro(){
    return(
        <View style={style.container}>
            <Text style={style.title}>Cadastro</Text>
            <Input icon="mail" placeholder="Email" />
            <Input icon="user" placeholder="Nome Completo" />
            <Input icon="user" placeholder="Endereço" />
            <Input icon="user" placeholder="Endereço" />
            <Input icon="user" placeholder="Endereço" />
            <Input icon="user" placeholder="Endereço" />
            <Input icon="user" placeholder="Endereço" />

            <Button textoButao="Cadastre"/>


   


        </View>
    )
}


const style = StyleSheet.create({
    container:{
        // flex:1,
        justifyContent:'center',
        alignItems:'center',
        padding:20
        
    },
    title:{
        fontSize:40,
        fontWeight:700
    }
})