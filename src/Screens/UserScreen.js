import { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, Button } from "react-native";
import { getUsers } from "../api/userApi";
import {TouchableOpacity} from "react-native";

function UserScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      const response = await getUsers();
      // console.log(response.data);
      setUsers(response.data.users);
    } 
    catch (error) {
      setError("Failed to load users");
    } 
    finally {
      setLoading(false);
    }
  }

 if (error) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>{error}</Text>

      <Button
        title="Try Again"
        onPress={() => {
          setLoading(true);
          setError(null);
          fetchUsers();
        }}
      />
    </View>
  );
}

  if (loading) {
    return <ActivityIndicator size="large" />;
  }
  
  if (users.length === 0) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>No users found.</Text>
    </View>
  );
}
  return (
    <FlatList
      data={users}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
  <TouchableOpacity
    onPress={() =>
      navigation.navigate("UserDetails", {
        user: item,
      })
    }
  >
    <View
      style={{
        padding: 15,
        borderBottomWidth: 1,
        borderColor: "#ddd",
      }}
    >
      <Text style={{ fontSize: 18 }}>
        {item.firstName} {item.lastName}
      </Text>

      <Text>{item.email}</Text>

      <Text>Role: {item.role}</Text>
    </View>
  </TouchableOpacity>
)}
    />
  );
}

export default UserScreen;