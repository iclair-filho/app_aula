import { Button } from '@/src/components/Button';
import { Input } from '@/src/components/Input';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, ImageBackground, StyleSheet, Text, View } from 'react-native';



export default function Login() {

    const dados = [
        { email: 'admin@email.com', senha: '123456', nome: 'Administrador', perfil:'Master' },
        { email: 'teste@email.com', senha: 'abc123', nome: 'Teste', perfil:'Cafecom Leite' },
    ];


    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    function Entrar() {
       const usuario = dados.find(
        (dados) => dados.email === email && dados.senha === senha
       )

       if (usuario) {
        Alert.alert('Bem vindos, você é: ', usuario.perfil)
        router.navigate('/Feed')
  
       } else {
        Alert.alert('Opa..., faz denovo!!!!')
       }
    }


    return (
        <ImageBackground style={style.bg} source={{ uri: "https://images.unsplash.com/photo-1521791136064-7986c2920216" }} blurRadius={5}>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Image style={style.logo} source={require('@/src/img/iconwhite.png')} />
            </View>

            <View style={style.card}>
                <Text style={style.title}>Entrar</Text>
                <Text style={style.subtitle}>Acesse com o e-mail e senha</Text>
                <View style={style.form}>
                    <Input icon='mail' onChangeText={setEmail} value={email} placeholder='Usuario' keyboardType='email-address' />
                    <Input icon='lock' onChangeText={setSenha} value={senha} placeholder='Senha' secureTextEntry />
                    <Button textoButao='Entrar' onPress={Entrar}/>
                </View>
            </View>

        </ImageBackground>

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
