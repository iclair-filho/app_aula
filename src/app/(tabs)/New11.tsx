import { BlogOne } from '@/src/components/BlogOne'
import { Alert, FlatList, StyleSheet, View } from 'react-native'

export default function New() {


    const dados = [
        {
            "id": 1,
            "titulo": "Prefeitura anuncia novo programa de saúde",
            "descricao": "Iniciativa visa ampliar o atendimento básico à população.",
            "categoria": "Saúde",
            "autor": "João Silva",
            "data_publicacao": "2026-03-20",
            "imagem": "https://s2-g1.glbimg.com/cHPknPhYS59H_G0b0VDl3ZboQKQ=/0x0:6886x4759/1008x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2022/V/5/XAB8nTSASMdhWCwyxkfA/judelaw.jpg",
            "conteudo": "O programa contará com novas unidades de atendimento e contratação de profissionais."
        },
        {
            "id": 2,
            "titulo": "Educação municipal recebe novos investimentos",
            "descricao": "Recursos serão aplicados na reforma de escolas.",
            "categoria": "Educação",
            "autor": "Maria Oliveira",
            "data_publicacao": "2026-03-19",
            "imagem": "https://s2-g1.glbimg.com/ciE4AGOGGDzu3vRdhOmfxyVs__A=/0x83:685x582/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2026/x/K/yRxYYkRGarp8v3HXocVQ/filhos2.jpg",
            "conteudo": "As reformas devem começar ainda este semestre, beneficiando centenas de alunos."
        },
        {
            "id": 3,
            "titulo": "Feira livre ganha nova organização",
            "descricao": "Projeto melhora a disposição dos feirantes.",
            "categoria": "Economia",
            "autor": "Carlos Souza",
            "data_publicacao": "2026-03-18",
            "imagem": "https://s2-g1.glbimg.com/OKf4UHa9BQHncWubmJzZHJMtKxo=/0x127:1694x1080/540x304/smart/filters:max_age(3600)/https://i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2026/g/a/GddAoNSD2a4Sb1DrgRfg/23juri2-copiar.jpg",
            "conteudo": "A iniciativa busca melhorar a mobilidade e aumentar as vendas dos comerciantes."
        },
        {
            "id": 4,
            "titulo": "Obras de pavimentação são iniciadas",
            "descricao": "Diversas ruas serão contempladas.",
            "categoria": "Infraestrutura",
            "autor": "Ana Costa",
            "data_publicacao": "2026-03-17",
            "imagem": "https://s2-g1.glbimg.com/Uadf_ZnQlXTtfyRdFi6hPqcj7Ok=/0x0:3500x1969/1080x608/smart/filters:max_age(3600)/https://i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2024/8/w/SC7F9ETieI2CPsUDnQMw/2024-12-26t121802z-1-lynxmpekbp07d-rtroptp-4-turkey-money-counterfeit-dollars.jpg",
            "conteudo": "O objetivo é melhorar o acesso e reduzir problemas durante o período chuvoso."
        },
        {
            "id": 5,
            "titulo": "Novo sistema de arrecadação é implantado",
            "descricao": "Tecnologia promete maior eficiência.",
            "categoria": "Tecnologia",
            "autor": "Pedro Lima",
            "data_publicacao": "2026-03-16",
            "imagem": "https://s2.glbimg.com/aaU47U-VtOy5ykYMd8W2Ic-o5vA=/540x304/top/smart/filters:max_age(3600)/https://s01.video.glbimg.com/deo/vi/54/70/14457054",
            "conteudo": "O sistema permitirá melhor controle das receitas municipais."
        },
        {
            "id": 6,
            "titulo": "Campanha de vacinação é ampliada",
            "descricao": "Mais postos disponíveis para a população.",
            "categoria": "Saúde",
            "autor": "Juliana Rocha",
            "data_publicacao": "2026-03-15",
            "imagem": "https://s2-g1.glbimg.com/j_pQOZuN0Ew93DDfkzWrkmYkq18=/0x57:1652x988/540x304/smart/filters:max_age(3600)/https://i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2026/4/e/K4DB8gSMef5QII52F12g/g1-2026-03-22t135536.769.png",
            "conteudo": "A meta é atingir 90% de cobertura vacinal."
        },
        {
            "id": 7,
            "titulo": "Projeto cultural incentiva artistas locais",
            "descricao": "Edital abre inscrições para financiamento.",
            "categoria": "Cultura",
            "autor": "Lucas Martins",
            "data_publicacao": "2026-03-14",
            "imagem": "https://s2-g1.glbimg.com/0E0wzocQRrPy4XaCydpv9eig9-Y=/0x0:960x540/540x304/smart/filters:max_age(3600)/https://i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2025/x/h/Sy5zSRTB22wBA8Shy7dg/imagem-do-whatsapp-de-2025-10-14-a-s-18.13.36-5d669ad5.jpg",
            "conteudo": "Os artistas poderão submeter projetos até o fim do mês."
        },
        {
            "id": 8,
            "titulo": "Transporte público terá novos horários",
            "descricao": "Mudanças visam atender melhor a população.",
            "categoria": "Mobilidade",
            "autor": "Fernanda Alves",
            "data_publicacao": "2026-03-13",
            "imagem": "https://s2-g1.glbimg.com/tBN88-vOmlT0Q1ectZRvPniKM-M=/0x36:800x486/540x304/smart/filters:max_age(3600)/https://i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2023/y/e/TgPxekTj6m3KUmNuMXjQ/1606153176253.jfif",
            "conteudo": "Os novos horários entram em vigor na próxima semana."
        },
        {
            "id": 9,
            "titulo": "Programa de capacitação profissional é lançado",
            "descricao": "Cursos gratuitos para jovens e adultos.",
            "categoria": "Emprego",
            "autor": "Ricardo Gomes",
            "data_publicacao": "2026-03-12",
            "imagem": "https://s2-g1.glbimg.com/OVjOJdFjFLkUlq5iJFMPYD2hHS4=/0x80:1200x755/540x304/smart/filters:max_age(3600)/https://i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2026/i/2/FqCgTTRreghguksIML1g/my26-escalade-iq-overview-storytelling-expressive-design-l.avif",
            "conteudo": "A iniciativa busca aumentar a empregabilidade na região."
        },
        {
            "id": 10,
            "titulo": "Ações de limpeza urbana são intensificadas",
            "descricao": "Mutirões acontecem em vários bairros.",
            "categoria": "Meio Ambiente",
            "autor": "Patrícia Fernandes",
            "data_publicacao": "2026-03-11",
            "imagem": "https://s2-g1.glbimg.com/fD_x3cETXQeyGjRqNnid7XYPKFE=/142x0:1109x544/540x304/smart/filters:max_age(3600)/https://i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2026/p/D/YcLtYdTUyrnhLjHv3j4g/ritchson-fast-x-60ogtq1.jpg",
            "conteudo": "A população também é incentivada a colaborar com a conservação da cidade."
        }
    ]

    

    function EntrarNoticias(){
        Alert.alert('CLicou')
    }

    return (
        <View style={style.container}>

            <FlatList
                data={dados}
                renderItem={({ item }) => <BlogOne onPress={EntrarNoticias} img={item.imagem} title={item.titulo} subtitle={item.conteudo} />}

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