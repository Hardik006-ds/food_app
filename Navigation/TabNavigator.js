import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import CategoriesScreen from "../src/Screens/CategoriesScreen";
import HomeStack from "./HomeStack";
import ProfileScreen from "../src/Screens/ProfileScreen";
import UserScreen from "../src/Screens/UserScreen";

const Tab = createBottomTabNavigator();

function TabNavigator({ route }) {

  const user = route.params?.user;

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "tomato",
        tabBarInactiveTintColor: "gray",
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        initialParams={{ user }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        initialParams={{ user }}
      />

      <Tab.Screen
        name="Users"
        component={UserScreen}
        initialParams={{ user }}
      />

      <Tab.Screen
      name="Categories"
      component={CategoriesScreen}
      />
    </Tab.Navigator>
  );
}

export default TabNavigator;