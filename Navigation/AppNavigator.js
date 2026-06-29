import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../src/Screens/Homescreen";
import Loginscreen from "../src/Screens/Loginscreen";
import TabNavigator from "./TabNavigator";
import UserScreen from "../src/Screens/UserScreen";
import UserDetailsScreen from "../src/Screens/UserDetailsScreen";
import SignupScreen from "../src/Screens/SignupScreen";
import BurgerScreen from "../src/Screens/BurgerScreen";
import CategoriesScreen from "../src/Screens/CategoriesScreen";
import CartScreen from "../src/Screens/CartScreen";

const Stack = createNativeStackNavigator();

function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        
        <Stack.Screen
          name="Login"
          component={Loginscreen}
        />
        <Stack.Screen
          name="Signup"
          component={SignupScreen}
          options={{ title: "Create Account" }}
        />
        <Stack.Screen
            name="Main"
            component={TabNavigator}
            options={{ headerShown: false }}
            />
        <Stack.Screen
          name="UserDetails"
          component={UserDetailsScreen}
          options={{ title: "User Details" }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          />

        <Stack.Screen
          name="Categories"
          component={CategoriesScreen}
          />
        <Stack.Screen
          name="Burger"
          component={BurgerScreen}
          />
        <Stack.Screen
          name="Cart"
          component={CartScreen}
          />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigator;