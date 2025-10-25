import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AppRoutes from './routes';
import FavoritesScreen from '../screens/favorites';
import OrdersScreen from '../screens/orders';
import ProfileScreen from '../screens/profile';
import NativeStackNavigator from './StackNavigator';
import TabIcons from './tabIcon';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={({route})=>({
                tabBarIcon:({focused})=>(<TabIcons route={route} focused={focused}  />), tabBarShowLabel:false, headerShown:false
            })}>
            <Tab.Screen name={AppRoutes.TAB} component={NativeStackNavigator} />
            <Tab.Screen name={AppRoutes.ORDERS} component={OrdersScreen} />
            <Tab.Screen name={AppRoutes.FAVORITES} component={FavoritesScreen} />
            <Tab.Screen name={AppRoutes.PROFILE} component={ProfileScreen} />
        </Tab.Navigator>
    );
};

export default BottomTabNavigator;
