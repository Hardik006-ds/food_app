import { View, Text, Button, StyleSheet, TextInput, Alert } from "react-native";
import { useState } from "react";
import { loginUser } from "../api/authApi";
import { TouchableOpacity } from "react-native";

function Loginscreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

 async function handleLogin() {
  try {
    console.log("Login button clicked");

    const response = await loginUser(username, password);

    console.log("API Response:", response.data);

    navigation.navigate("Main", {
      user: response.data,
    });

  } catch (error) {
    console.log("LOGIN ERROR:", error);
  }
}

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Welcome{"\n"}Back!
      </Text>

      <TextInput
        placeholder="Username"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        placeholder="Password"
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.loginButton}
        onPress={handleLogin}
      >
        <Text style={styles.loginButtonText}>
          Login
        </Text>
      </TouchableOpacity>

      <Text style={styles.orText}>- OR Continue with -</Text>

      <View style={styles.socialContainer}>
        <View style={styles.socialCircle} />
        <View style={styles.socialCircle} />
        <View style={styles.socialCircle} />
      </View>

      <View style={styles.footer}>
        <Text>Create An Account </Text>

      <TouchableOpacity
        onPress={() => navigation.navigate("Signup")}
      >
        <Text style={styles.link}>Sign Up</Text>
      </TouchableOpacity>
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 30,
    justifyContent: "center",
  },

  title: {
    fontSize: 42,
    fontWeight: "bold",
    marginBottom: 40,
    alignSelf: "flex-start",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    width: "100%",
    padding: 15,
    marginBottom: 20,
    borderRadius: 12,
  },

  loginButton: {
    backgroundColor: "#f44c6c",
    padding: 18,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
},

  loginButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
},
  orText: {
    textAlign: "center",
    marginTop: 40,
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 20,
  },

  socialCircle: {
    width: 55,
    height: 55,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#f44c6c",
    marginHorizontal: 10,
  },

footer: {
  flexDirection: "row",
  justifyContent: "center",
},

link: {
  color: "#f44c6c",
  fontWeight: "bold",
  textDecorationLine: "underline",
},  
});

export default Loginscreen;