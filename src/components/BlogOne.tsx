import { Image, StyleSheet, Text, TouchableOpacity, TouchableOpacityProps, View } from 'react-native'


type ItensProps = TouchableOpacityProps & {
    title: string,
    subtitle: string,
    img: string
}


export function BlogOne({ title, subtitle, img, ...rest }: ItensProps) {
    return (
        <TouchableOpacity activeOpacity={0.7} {...rest} style={{ marginBottom: 12 }}>

            <View style={style.cardNew}>
                <Image style={style.img} source={{ uri: img }} />
                <View style={{ flex: 1, justifyContent: 'center' }}>

                    <Text style={{ fontSize: 15, fontWeight: 'bold' }}>{title}</Text>
                    <Text style={{ fontSize: 10 }}>{subtitle}</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

const style = StyleSheet.create({
    cardNew: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 5,
        borderColor: '#222',
        width: '100%',
        gap: 5,
        borderRadius: 10,
        height: 100


    },
    img: {
        width: 100,
        height: 100,
        padding: 20,
        borderRadius: 2,
        resizeMode: 'contain',


    }
})