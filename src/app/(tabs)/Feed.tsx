import { Button } from '@/src/components/Button'
import { StyleSheet, Text, View } from 'react-native'

export default function Feed(){
    return(
        <View style={style.container}>
            <Text style={style.title}>Feed</Text>
   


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