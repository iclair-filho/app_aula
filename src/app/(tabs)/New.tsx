import { BlogOne } from '@/src/components/BlogOne';
import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, View } from 'react-native';

export default function New() {


    type News = {
        urlToImage : any,
        title    : string,
        content: string | null,
    }

    const [dados, setDados] = useState<News[]>([]);

    async function buscarDados() {
        const response = await fetch('https://newsapi.org/v2/everything?q=tesla&from=2026-03-17&sortBy=publishedAt&apiKey=ce755bb091b34f5c88d83c8b8e2af613')
        const data = await response.json()
        setDados(data.articles)
        
    }


    // useEffect ( () => {}, [] )

    useEffect(() => {
        buscarDados();
    }, [])

    function EntrarNoticias(id:string) {
        Alert.alert('CLicou', id)
    }

    return (
        <View style={style.container}>
            <FlatList 
                data={dados}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item}) => (
                    <BlogOne onPress={()=>{EntrarNoticias(item.title)}} title={item.title} img={item.urlToImage} subtitle={item.title}/>
                 )}
            />
        </View>
    )
}


const style = StyleSheet.create({
    container: {
        // flex:1,
        // justifyContent: 'center',
        // alignItems: 'center',
        padding: 10,
        marginBottom: 20
    },
    title: {
        fontSize: 18,
        fontWeight: 700,
        margin: 20
    }
})