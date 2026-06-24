import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BurgerScreen from "../src/Screens/BurgerScreen";
import Homescreen from "../src/Screens/Homescreen";
import CategoriesScreen from "../src/Screens/CategoriesScreen";
import BurgerCustomizationScreen from "../src/Screens/BurgerCustomizationScreen";

const Stack = createNativeStackNavigator();


function HomeStack({route}) {

  const user = route.params?.user;


  return (

    <Stack.Navigator>

      <Stack.Screen
        name="HomeMain"
        component={Homescreen}
        initialParams={{user}}
        options={{
          headerShown:false
        }}
      />


      <Stack.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{
          headerShown:false
        }}
      />


      <Stack.Screen
        name="Burger"
        component={BurgerScreen}
        options={{
          headerShown:false
        }}
      />

      <Stack.Screen

        name="BurgerCustomization"

        component={BurgerCustomizationScreen}

        options={{
        headerShown:false
        }}

        />

    </Stack.Navigator>

  );
}


export default HomeStack;