import { View, Text, StyleSheet, Button } from "react-native";

function ProfileScreen({ route, navigation }) {

  const user = route.params?.user;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <Text>Name: {user?.firstName} {user?.lastName}</Text>

      <Text>Email: {user?.email}</Text>

      <Text>Gender: {user?.gender}</Text>

      <Text>Phone: {user?.phone}</Text>

      <Text>Age: {user?.age}</Text>

      <Button
        title="Logout"
        onPress={() =>
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          })
        }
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

export default ProfileScreen;