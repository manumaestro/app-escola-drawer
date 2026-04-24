import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import InicioScreen from './src/screens/InicioScreen';
import DisciplinasScreen from './src/screens/DisciplinasScreen';
import TarefasScreen from './src/screens/TarefasScreen';
import PerfilScreen from './src/screens/PerfilScreen';

const Drawer = createDrawerNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Drawer.Navigator
                screenOptions={{
                    headerStyle: {
                        backgroundColor: '#FF1493',
                    },
                    headerTintColor: '#fff',
                    drawerActiveTintColor: '#FF1493',
                    drawerActiveBackgroundColor: '#FFE4F2',
                    drawerInactiveTintColor: '#555',
                }}>
                <Drawer.Screen name="🏠 Início" component={InicioScreen} />
                <Drawer.Screen name="📚 Disciplinas" component={DisciplinaScreen} />
                <Drawer.Screen name="📝 Tarefas" component={TarefaScreen} />
                <Drawer.Screen name="👤 Perfil" component={PerfilScreen} />
            </Drawer.Navigator>
        </NavigationContainer>
    );
}
