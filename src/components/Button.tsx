import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native'

type TextProps = TouchableOpacityProps & {
    textoButao: string,

  }

export function Button({textoButao, ...rest}:TextProps) {
    return (
        <TouchableOpacity style={style.button} activeOpacity={0.7} {...rest} >
            <Text style={style.buttonText}>{textoButao} </Text>
        </TouchableOpacity>
    )
}

const style = StyleSheet.create({
    button:{
        backgroundColor:'#11386a',
        padding: 12,
        alignItems:'center',
        borderRadius:12,
        
    },
    buttonText:{
        color:'#fff',
        fontSize:18,
        fontWeight:'bold'
    }
})