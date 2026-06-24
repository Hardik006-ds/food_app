import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'

function SignupScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Create an{"\n"}account
            </Text>

            <TextInput
                placeholder='Username or Email'
                style={styles.input}
            />

            <TextInput
                placeholder='Password'
                secureTextEntry
                style={styles.input}
            />

            <TextInput
                placeholder='Confirm Password'
                secureTextEntry
                style={styles.input}
            />

            <Text style={styles.terms}>
                By creating an account, you agree to the public offer.
            </Text>

            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Create Account</Text>
            </TouchableOpacity>

            <Text style={styles.orText}>- Or continue with -  </Text>

            <View style={styles.socialContainer}>
                <View style={styles.socialCircle}/>
                <View style={styles.socialCircle}/>
                <View style={styles.socialCircle}/>
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>I already have an Account</Text>
                <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                    <Text style={styles.link}>Login</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 30,
        justifyContent: "center",
        backgroundColor: "#fff",
    },

    title: {
        fontSize: 42,
        fontWeight: "bold",
        marginBottom: 40,
    },

    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 12,
        padding: 15,
        marginBottom: 20,
    },

    button: {
        backgroundColor: "#f44c6c",
        padding: 18,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 20,
    },

    buttonText: {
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

    terms: {
        color: "#777",
    }
})

export default SignupScreen
