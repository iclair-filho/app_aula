import { StyleSheet, Text, View } from 'react-native';



export default function Cadastro() {






    return (
        <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
            <Text style={style.title}>Cadastro</Text>
        </View>

    )
}

const style = StyleSheet.create({
    bg: {
        flex: 1,
        justifyContent: 'center',
        resizeMode: 'contain',
        padding: 10,
        backgroundColor: '#030f25',
        opacity: 0.9
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 25,
        shadowColor: '#3e3b3b',
        shadowOpacity: 0.7,
        shadowRadius: 10,
        elevation: 50

    },
    title: {
        fontSize: 25,
        fontWeight: '700'
    },
    subtitle: {
        fontSize: 15,
        fontWeight: 400,
        color: '#111'
    },
    logo: {
        width: 200,
        height: 200,
        resizeMode: 'contain',


    },
    form: {
        marginTop: 20,
        gap: 2
    }

})
