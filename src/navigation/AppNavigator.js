import { NavigationContainer } from "@react-navigation/native";
import NativeStackNavigator from "./StackNavigator";
import BottomTabNavigator from "./BottomTabNavigator";

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <BottomTabNavigator />
        </NavigationContainer>
    );
}

export default AppNavigator;