import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AppRoutes from './routes';
import HomeScreen from '../screens/home';
import DetailsScreen from '../screens/detail';
import CartScreen from '../screens/cart';

const Stack = createNativeStackNavigator();
const NativeStackNavigator = () => {
    return (
        <Stack.Navigator
            screenOptions={{headerShown: false}}
            initialRouteName={AppRoutes.HOME}
        >
            <Stack.Screen name={AppRoutes.DETAILS} component={DetailsScreen} />
            <Stack.Screen name={AppRoutes.HOME} component={HomeScreen} />
            <Stack.Screen name={AppRoutes.CART} component={CartScreen} />
        </Stack.Navigator>
    );
}

export default NativeStackNavigator;