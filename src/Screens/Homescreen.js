import { View, Text, Button, StyleSheet } from "react-native";

function Homescreen({ route, navigation }) {

  const user = route.params?.user;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Welcome {user?.firstName}
      </Text>

      <Text>{user?.email}</Text>

    <Button
      title="Categories"
      onPress={() => navigation.navigate("Categories")}
    />  
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});

export default Homescreen;