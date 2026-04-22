import { Feather } from '@expo/vector-icons'
import { Tabs } from 'expo-router'


export default function TabLayout() {
    return (
        <Tabs screenOptions={{ headerShown: true, headerStyle: { backgroundColor: '#615d6d' }, headerTintColor: '#fff' }}>
            <Tabs.Screen
                name="Feed"
                options={{
                    tabBarIcon: ({ color }) => <Feather name="home" color={color} size={20} />
                }}
            ></Tabs.Screen>
            <Tabs.Screen
                name="New"
                options={{
                    tabBarIcon: ({ color }) => <Feather name="map-pin" color={color} size={20} />,
                    title: 'Notícias'
                }}
            ></Tabs.Screen>
            <Tabs.Screen
                name="Menu"
                options={{
                    tabBarIcon: ({ color }) => <Feather name="menu" color={color} size={20} />
                }}
            ></Tabs.Screen>
            <Tabs.Screen
                name="Lista"
                options={{
                    tabBarIcon: ({ color }) => <Feather name="list" color={color} size={20} />
                }}
            >

            </Tabs.Screen>
            <Tabs.Screen
                name="Cadastro"
                options={
                    {
                        tabBarIcon: ({color}) => <Feather name="user" color={color} size={20} />
                    }
                }
            >

            </Tabs.Screen>
            <Tabs.Screen
                name="New11"
                options={
                    {
                        tabBarIcon:({color})=><Feather name="list" color={color} size={20}/>
                    }
                }
            />



        </Tabs>
    )
}