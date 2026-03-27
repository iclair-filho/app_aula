import { StyleSheet, Text, View } from 'react-native'

export default function Menu(){
    return(
        <View style={style.container}>
            <Text style={style.title}>Menu</Text>
            

        </View>
    )
}


const style = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        padding: 10,
        marginBottom:20
    },
    title:{
        fontSize:18,
        fontWeight:700,
        margin:20
    }
})