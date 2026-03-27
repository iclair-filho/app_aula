import { Feather } from '@expo/vector-icons';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';

type InputProps = TextInputProps & {
    icon: keyof typeof Feather.glyphMap
} 

export function Input({icon, ...rest}: InputProps){
    return (
        <View style={style.container}>
            <Feather name={icon} size={20} color="#777"/>
            <TextInput style={style.input} {...rest} />
        </View>
    )
}

const style = StyleSheet.create({
    container:{
        flexDirection:'row',
        alignItems:'center',
        borderColor:'#ddd',
        borderWidth:1,
        height:50,
        marginBottom:15,
        paddingHorizontal:12,
        borderRadius:10

    },
    input:{
        flex:1,
        marginLeft:10,
        fontSize:16
    }
})