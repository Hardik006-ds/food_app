import {View, Text, StyleSheet} from 'react-native';

function UserDetailsScreen({route}) {
  const user = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>User Details</Text>

      <Text>ID: {user.id}</Text>
      <Text>Name: {user.firstName} {user.lastName}</Text>
      <Text>Username: {user.username}</Text>
      <Text>Email: {user.email}</Text>
      <Text>Gender: {user.gender}</Text>
      <Text>Phone: {user.phone}</Text>
      <Text>Age: {user.age}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },
});

export default UserDetailsScreen;