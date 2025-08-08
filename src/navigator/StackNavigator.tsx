import { createStackNavigator } from '@react-navigation/stack';
import { Screen1 } from '../screens/Screen1';
import { Screen2 } from '../screens/Screen2';

const Stack = createStackNavigator();

export const StackNavigator = () => {
    return (
        <Stack.Navigator
        screenOptions={{
            cardStyle:{
                backgroundColor: 'white'
            },
            headerShown: true,
            headerStyle:{
                elevation:5
            }
        }}
        >
            <Stack.Screen name="Pantalla1" options={{title: "Bienvenido", headerShown:false}} component={Screen1} />
            <Stack.Screen name="Pantalla2" options={{title: "Formulario"}} component={Screen2} />
        </Stack.Navigator>
    );
}